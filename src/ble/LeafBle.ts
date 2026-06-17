import {
  SETTINGS_SERVICE_UUID,
  CMD_CHARACTERISTIC_UUID,
  RSP_CHARACTERISTIC_UUID,
  CHUNK_FINAL,
} from './constants'
import type { DeviceResponse } from '@/settings/types'

export type BleEvent =
  | { type: 'connected'; deviceName: string }
  | { type: 'disconnected' }
  | { type: 'chunk'; count: number }
  | { type: 'response'; data: DeviceResponse }
  | { type: 'error'; message: string }

export class LeafBle {
  private device: BluetoothDevice | null = null
  private cmdChar: BluetoothRemoteGATTCharacteristic | null = null
  private buffer = ''
  private chunkCount = 0
  private readTimeout: ReturnType<typeof setTimeout> | null = null
  private listeners: Array<(event: BleEvent) => void> = []

  on(listener: (event: BleEvent) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  private emit(event: BleEvent) {
    this.listeners.forEach((l) => l(event))
  }

  get connected() {
    return this.device?.gatt?.connected ?? false
  }

  get deviceName() {
    return this.device?.name ?? null
  }

  async connect() {
    const device = await navigator.bluetooth.requestDevice({
      filters: [{ namePrefix: 'Leaf: ' }],
      optionalServices: [SETTINGS_SERVICE_UUID],
    })

    device.addEventListener('gattserverdisconnected', () => {
      this.cmdChar = null
      this.buffer = ''
      this.emit({ type: 'disconnected' })
    })

    const server = await device.gatt!.connect()
    const service = await server.getPrimaryService(SETTINGS_SERVICE_UUID)
    const cmdChar = await service.getCharacteristic(CMD_CHARACTERISTIC_UUID)
    const rspChar = await service.getCharacteristic(RSP_CHARACTERISTIC_UUID)

    await rspChar.startNotifications()
    rspChar.addEventListener('characteristicvaluechanged', this.handleNotification)

    this.device = device
    this.cmdChar = cmdChar
    this.emit({ type: 'connected', deviceName: device.name ?? 'Leaf' })
  }

  async disconnect() {
    this.device?.gatt?.disconnect()
  }

  async sendCommand(obj: object) {
    if (!this.cmdChar) throw new Error('Not connected')
    this.buffer = ''
    this.chunkCount = 0
    console.log('[BLE] sendCommand', JSON.stringify(obj))
    this.readTimeout = setTimeout(() => {
      console.warn('[BLE] read timed out, buffer had', this.buffer.length, 'bytes')
      this.buffer = ''
      this.chunkCount = 0
      this.emit({ type: 'error', message: 'Read timed out — try again' })
    }, 15000)
    const bytes = new TextEncoder().encode(JSON.stringify(obj))
    await this.cmdChar.writeValueWithoutResponse(bytes)
    console.log('[BLE] writeValueWithoutResponse resolved')
  }

  private handleNotification = (event: Event) => {
    const data = (event.target as BluetoothRemoteGATTCharacteristic).value!
    const flag = data.getUint8(0)
    // Use byteOffset/byteLength so this works even if the DataView is a window into a larger buffer
    const chunk = new TextDecoder().decode(
      new Uint8Array(data.buffer, data.byteOffset + 1, data.byteLength - 1)
    )
    const bufferBefore = this.buffer.length
    this.buffer += chunk
    this.chunkCount++
    console.log(
      `[BLE] chunk #${this.chunkCount} flag=0x${flag.toString(16).padStart(2, '0')}`,
      `chunkBytes=${chunk.length} bufferBefore=${bufferBefore} bufferAfter=${this.buffer.length}`
    )
    this.emit({ type: 'chunk', count: this.chunkCount })

    if (flag !== CHUNK_FINAL) {
      // ACK each non-final chunk so the device sends the next one
      const ack = new TextEncoder().encode(JSON.stringify({ op: 'ack' }))
      this.cmdChar!.writeValueWithoutResponse(ack)
        .then(() => console.log(`[BLE] ack sent for chunk #${this.chunkCount}`))
        .catch((e: unknown) => console.error('[BLE] ack failed:', e))
    }

    if (flag === CHUNK_FINAL) {
      if (this.readTimeout) {
        clearTimeout(this.readTimeout)
        this.readTimeout = null
      }
      const raw = this.buffer
      this.buffer = ''
      this.chunkCount = 0
      console.log(`[BLE] final chunk — parsing ${raw.length} bytes`)
      console.log('[BLE] raw[:80]', raw.slice(0, 80))
      console.log('[BLE] raw[-80:]', raw.slice(-80))
      try {
        const response = JSON.parse(raw) as DeviceResponse
        console.log('[BLE] parse OK, keys:', Object.keys(response))
        this.emit({ type: 'response', data: response })
      } catch (e) {
        console.error('[BLE] parse failed:', e)
        this.emit({ type: 'error', message: `Failed to parse response: ${raw}` })
      }
    }
  }
}
