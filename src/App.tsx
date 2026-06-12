import { useBle } from '@/hooks/useBle'
import { ConnectionBar } from '@/components/ConnectionBar'
import { SettingsForm } from '@/components/SettingsForm'
import { FallingLeaves } from '@/components/FallingLeaves'
import { CursorLeaves } from '@/components/CursorLeaves'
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
    <div className="min-h-screen bg-background flex flex-col" style={{ position: 'relative' }}>
      <FallingLeaves />
      <CursorLeaves />

      <div className="flex flex-col flex-1" style={{ position: 'relative', zIndex: 1 }}>
        <ConnectionBar
          connectionState={connectionState}
          deviceName={deviceName}
          macAddress={settings?.macAddress ?? null}
          onConnect={connect}
          onDisconnect={disconnect}
        />

        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 space-y-4">
          {statusMessage && (
            <div
              className="text-sm px-4 py-3"
              style={{
                border: `1px solid ${statusKind === 'error' ? 'oklch(0.55 0.18 27)' : 'oklch(0.22 0.02 145)'}`,
                background: statusKind === 'error' ? 'oklch(0.11 0.04 27 / 0.5)' : 'oklch(0.11 0.01 145)',
                color: statusKind === 'error' ? 'oklch(0.72 0.14 27)' : 'oklch(0.60 0.16 145)',
                fontFamily: "'VT323', monospace",
                fontSize: '1.15rem',
              }}
            >
              {statusKind === 'error' ? '⚠ ' : '▸ '}{statusMessage}
            </div>
          )}

          {!isConnected && (
            <div className="text-center py-20 space-y-5">
              <div style={{ fontSize: '2.5rem', opacity: 0.4 }}>🍃</div>
              <p style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.6rem',
                color: 'oklch(0.50 0 0)',
                lineHeight: 2,
              }}>
                NO DEVICE CONNECTED
              </p>
              <p style={{
                fontFamily: "'VT323', monospace",
                fontSize: '1.2rem',
                color: 'oklch(0.42 0 0)',
                lineHeight: 1.6,
                maxWidth: '26rem',
                margin: '0 auto',
              }}>
                On your Leaf, navigate to{' '}
                <span style={{ color: 'oklch(0.60 0.16 145)' }}>
                  System → Bluetooth → Settings
                </span>
                {' '}and note the 6-digit PIN. Then click Connect.
              </p>
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.38rem',
                color: 'oklch(0.28 0.02 145)',
                marginTop: '1.5rem',
              }}>
                <span className="blink">▮</span> AWAITING SIGNAL
              </div>
            </div>
          )}

          {isConnected && !settings && (
            <div className="text-center py-20 space-y-5">
              <div style={{ fontSize: '2rem', opacity: 0.5 }}>🌿</div>
              <p style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.48rem',
                color: 'oklch(0.50 0 0)',
                lineHeight: 2,
              }}>
                DEVICE READY
              </p>
              <Button onClick={fetchSettings} disabled={isLoading} size="lg">
                {isLoading ? '🍃 READING...' : 'READ SETTINGS'}
              </Button>
              {isLoading && (
                <p style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '1rem',
                  color: 'oklch(0.40 0 0)',
                }}>
                  <span className="blink">▮</span> receiving data...
                </p>
              )}
            </div>
          )}

          {isConnected && settings && (
            <>
              <div className="flex justify-end">
                <Button variant="outline" size="sm" onClick={fetchSettings} disabled={isLoading}>
                  {isLoading ? 'READING...' : '↺ REFRESH'}
                </Button>
              </div>
              <SettingsForm settings={settings} isLoading={isLoading} onApply={applySettings} />
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
