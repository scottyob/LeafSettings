import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ConnectionState } from '@/hooks/useBle'

interface Props {
  connectionState: ConnectionState
  deviceName: string | null
  onConnect: () => void
  onDisconnect: () => void
}

const stateLabel: Record<ConnectionState, string> = {
  idle: 'Disconnected',
  connecting: 'Connecting…',
  connected: 'Connected',
  disconnected: 'Disconnected',
}

const stateVariant: Record<ConnectionState, 'default' | 'secondary' | 'destructive' | 'outline'> =
  {
    idle: 'secondary',
    connecting: 'outline',
    connected: 'default',
    disconnected: 'destructive',
  }

export function ConnectionBar({ connectionState, deviceName, onConnect, onDisconnect }: Props) {
  const isConnected = connectionState === 'connected'
  const isConnecting = connectionState === 'connecting'

  return (
    <div className="flex items-center justify-between gap-4 p-4 border-b bg-card">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-lg">Leaf Settings</span>
        <Badge variant={stateVariant[connectionState]}>{stateLabel[connectionState]}</Badge>
        {deviceName && isConnected && (
          <span className="text-sm text-muted-foreground">{deviceName}</span>
        )}
      </div>
      <Button
        onClick={isConnected ? onDisconnect : onConnect}
        disabled={isConnecting}
        variant={isConnected ? 'outline' : 'default'}
        size="sm"
      >
        {isConnecting ? 'Connecting…' : isConnected ? 'Disconnect' : 'Connect via Bluetooth'}
      </Button>
    </div>
  )
}
