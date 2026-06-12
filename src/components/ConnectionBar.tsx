import { Button } from '@/components/ui/button'
import type { ConnectionState } from '@/hooks/useBle'

interface Props {
  connectionState: ConnectionState
  deviceName: string | null
  onConnect: () => void
  onDisconnect: () => void
}

const stateEmoji: Record<ConnectionState, string> = {
  idle: '📡',
  connecting: '⏳',
  connected: '🍃',
  disconnected: '💀',
}

const stateLabel: Record<ConnectionState, string> = {
  idle: 'OFFLINE',
  connecting: 'LINKING...',
  connected: 'JACKED IN',
  disconnected: 'DROPPED',
}

const stateColor: Record<ConnectionState, string> = {
  idle:         'oklch(0.62 0.17 140)',
  connecting:   'oklch(0.86 0.19 88)',
  connected:    'oklch(0.75 0.28 140)',
  disconnected: 'oklch(0.62 0.22 27)',
}

export function ConnectionBar({ connectionState, deviceName, onConnect, onDisconnect }: Props) {
  const isConnected  = connectionState === 'connected'
  const isConnecting = connectionState === 'connecting'

  return (
    <div
      className="flex items-center justify-between gap-4 px-4 py-3 border-b"
      style={{
        background: 'oklch(0.11 0.04 145)',
        borderColor: 'oklch(0.46 0.19 140)',
        borderBottomWidth: '2px',
        boxShadow: '0 2px 16px oklch(0.75 0.28 140 / 0.25)',
      }}
    >
      <div className="flex items-center gap-4">
        {/* Title */}
        <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.75rem', lineHeight: 1.4 }}>
          <span style={{ color: 'oklch(0.75 0.28 140)', textShadow: '0 0 12px oklch(0.75 0.28 140)' }}>
            🍃&nbsp;LEAF
          </span>
          <span style={{ color: 'oklch(0.86 0.19 88)', textShadow: '0 0 12px oklch(0.86 0.19 88)' }}>
            &nbsp;SETTINGS&nbsp;
          </span>
          <span style={{ color: 'oklch(0.75 0.28 140)', textShadow: '0 0 12px oklch(0.75 0.28 140)' }}>
            🍃
          </span>
        </div>

        {/* Status badge */}
        <span
          className={isConnecting ? 'blink' : ''}
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '0.42rem',
            padding: '3px 8px',
            border: `2px solid ${stateColor[connectionState]}`,
            color: stateColor[connectionState],
            textShadow: `0 0 8px ${stateColor[connectionState]}`,
            boxShadow: `0 0 8px ${stateColor[connectionState]}40`,
            letterSpacing: '0.05em',
          }}
        >
          {stateEmoji[connectionState]}&nbsp;{stateLabel[connectionState]}
        </span>

        {/* Device name */}
        {isConnected && deviceName && (
          <span style={{
            fontFamily: "'VT323', monospace",
            fontSize: '1.1rem',
            color: 'oklch(0.62 0.17 140)',
          }}>
            ▸ {deviceName}
          </span>
        )}
      </div>

      <Button
        onClick={isConnected ? onDisconnect : onConnect}
        disabled={isConnecting}
        variant={isConnected ? 'outline' : 'default'}
        size="sm"
      >
        {isConnecting
          ? '>> LINKING...'
          : isConnected
            ? '[ DISCONNECT ]'
            : '>> CONNECT VIA BT'}
      </Button>
    </div>
  )
}
