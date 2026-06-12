import { useBle } from '@/hooks/useBle'
import { ConnectionBar } from '@/components/ConnectionBar'
import { SettingsForm } from '@/components/SettingsForm'
import { Button } from '@/components/ui/button'

function App() {
  const {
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
  } = useBle()

  const isConnected = connectionState === 'connected'

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ConnectionBar
        connectionState={connectionState}
        deviceName={deviceName}
        onConnect={connect}
        onDisconnect={disconnect}
      />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 space-y-4">
        {statusMessage && (
          <div className={`rounded-md border text-sm px-4 py-3 ${
            statusKind === 'error'
              ? 'border-destructive/50 bg-destructive/10 text-destructive'
              : 'border-border bg-muted text-muted-foreground'
          }`}>
            {statusMessage}
          </div>
        )}

        {!isConnected && (
          <div className="text-center py-20 space-y-4 text-muted-foreground">
            <p className="text-lg font-medium">No device connected</p>
            <p className="text-sm max-w-sm mx-auto">
              On your Leaf, navigate to{' '}
              <span className="font-mono text-foreground">
                System → Bluetooth → Settings
              </span>{' '}
              and note the 6-digit PIN. Then click Connect.
            </p>
          </div>
        )}

        {isConnected && !settings && (
          <div className="text-center py-20 space-y-4">
            <p className="text-muted-foreground">Connected — ready to read settings.</p>
            <Button onClick={fetchSettings} disabled={isLoading}>
              {isLoading ? 'Reading…' : 'Read Settings'}
            </Button>
          </div>
        )}

        {isConnected && settings && (
          <>
            <div className="flex justify-end">
              <Button variant="outline" size="sm" onClick={fetchSettings} disabled={isLoading}>
                {isLoading ? 'Reading…' : 'Refresh'}
              </Button>
            </div>
            <SettingsForm settings={settings} isLoading={isLoading} onApply={applySettings} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
