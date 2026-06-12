import { useCallback, useEffect, useRef, useState } from 'react'
import { LeafBle } from '@/ble/LeafBle'
import type { BleEvent } from '@/ble/LeafBle'
import type { LeafSettings, PartialSettings } from '@/settings/types'
import { isErrorResponse, isOkResponse, isSettingsResponse } from '@/settings/types'

export type ConnectionState = 'idle' | 'connecting' | 'connected' | 'disconnected'

export interface BleState {
  connectionState: ConnectionState
  deviceName: string | null
  settings: LeafSettings | null
  statusMessage: string | null
  statusKind: 'error' | 'info' | null
  isLoading: boolean
  connect: () => Promise<void>
  disconnect: () => void
  fetchSettings: () => Promise<void>
  applySettings: (pin: number, changes: PartialSettings) => Promise<void>
}

export function useBle(): BleState {
  const ble = useRef(new LeafBle())
  const [connectionState, setConnectionState] = useState<ConnectionState>('idle')
  const [deviceName, setDeviceName] = useState<string | null>(null)
  const [settings, setSettings] = useState<LeafSettings | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [statusKind, setStatusKind] = useState<'error' | 'info' | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const setStatus = (msg: string | null, kind: 'error' | 'info' | null = null) => {
    setStatusMessage(msg)
    setStatusKind(msg ? kind : null)
  }

  useEffect(() => {
    const off = ble.current.on((event: BleEvent) => {
      switch (event.type) {
        case 'connected':
          setConnectionState('connected')
          setDeviceName(event.deviceName)
          setStatus(null)
          break
        case 'disconnected':
          setConnectionState('disconnected')
          setSettings(null)
          setStatus('Device disconnected', 'info')
          setIsLoading(false)
          break
        case 'chunk':
          setStatus(`Receiving… (${event.count} packets)`, 'info')
          break
        case 'response':
          setIsLoading(false)
          setStatus(null)
          if (isErrorResponse(event.data)) {
            setStatus(`Error: ${event.data.error}`, 'error')
          } else if (isOkResponse(event.data)) {
            setStatus('Settings saved — device is restarting…', 'info')
          } else if (isSettingsResponse(event.data)) {
            setSettings(event.data)
          }
          break
        case 'error':
          setIsLoading(false)
          setStatus(event.message, 'error')
          break
      }
    })
    return off
  }, [])

  const connect = useCallback(async () => {
    setConnectionState('connecting')
    setStatus(null)
    try {
      await ble.current.connect()
    } catch (err) {
      setConnectionState('idle')
      setStatus(err instanceof Error ? err.message : 'Connection failed', 'error')
    }
  }, [])

  const disconnect = useCallback(() => {
    ble.current.disconnect()
  }, [])

  const fetchSettings = useCallback(async () => {
    setIsLoading(true)
    setStatus(null)
    try {
      await ble.current.sendCommand({ op: 'get' })
    } catch (err) {
      setIsLoading(false)
      setStatus(err instanceof Error ? err.message : 'Failed to send command', 'error')
    }
  }, [])

  const applySettings = useCallback(async (pin: number, changes: PartialSettings) => {
    setIsLoading(true)
    setStatus(null)
    try {
      await ble.current.sendCommand({ op: 'apply', pin, settings: changes })
    } catch (err) {
      setIsLoading(false)
      setStatus(err instanceof Error ? err.message : 'Failed to send command', 'error')
    }
  }, [])

  return {
    connectionState,
    deviceName,
    settings,
    statusMessage,
    statusKind,
    isLoading,
    connect,
    disconnect,
    fetchSettings,
    applySettings,
  }
}
