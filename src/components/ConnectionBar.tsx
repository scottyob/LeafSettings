import { Button } from '@/components/ui/button'
import type { ConnectionState } from '@/hooks/useBle'

interface Props {
  connectionState: ConnectionState
  deviceName: string | null
  macAddress: string | null
  onConnect: () => void
  onDisconnect: () => void
}

const stateLabel: Record<ConnectionState, string> = {
  idle:         'OFFLINE',
  connecting:   'LINKING...',
  connected:    'CONNECTED',
  disconnected: 'DISCONNECTED',
}

export function ConnectionBar({ connectionState, deviceName, macAddress, onConnect, onDisconnect }: Props) {
  const isConnected  = connectionState === 'connected'
  const isConnecting = connectionState === 'connecting'

  return (
    <div
      className="flex items-center justify-between gap-4 px-5 py-3"
      style={{
        background: 'oklch(0.22 0.08 145)',          /* dark green panel — like ref site */
        borderBottom: '3px solid oklch(0.14 0.06 145)',
        boxShadow: '0 4px 0 oklch(0.14 0.06 145)',
      }}
    >
      <div className="flex items-center gap-5">
        {/* Title */}
        <span style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '0.72rem',
          color: 'oklch(0.84 0.06 112)',
          letterSpacing: '0.04em',
        }}>
          🍃 LEAF SETTINGS
        </span>

        {/* Status badge — GB dialog style */}
        <span
          className={isConnecting ? 'blink' : ''}
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '0.36rem',
            padding: '3px 8px',
            background: 'oklch(0.84 0.06 112)',
            color: 'oklch(0.22 0.08 145)',
            border: '2px solid oklch(0.14 0.06 145)',
            boxShadow: '2px 2px 0 oklch(0.14 0.06 145)',
            letterSpacing: '0.05em',
          }}
        >
          {stateLabel[connectionState]}
        </span>

        {isConnected && deviceName && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span style={{
              fontFamily: "'VT323', monospace",
              fontSize: '1.1rem',
              color: 'oklch(0.65 0.07 130)',
              lineHeight: 1,
            }}>
              {deviceName}
            </span>
            {macAddress && (
              <span style={{
                fontFamily: "'VT323', monospace",
                fontSize: '0.72rem',
                color: 'oklch(0.45 0.05 140)',
                lineHeight: 1,
              }}>
                {macAddress}
              </span>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={isConnected ? onDisconnect : onConnect}
        disabled={isConnecting}
        size="sm"
        style={{
          background: 'oklch(0.84 0.06 112)',
          color: 'oklch(0.22 0.08 145)',
          border: '2px solid oklch(0.14 0.06 145)',
          boxShadow: '3px 3px 0 oklch(0.14 0.06 145)',
        }}
      >
        {isConnecting ? 'LINKING...' : isConnected ? 'DISCONNECT' : 'CONNECT VIA BLUETOOTH'}
      </Button>
    </div>
  )
}
