import { useBle } from '@/hooks/useBle'
import { ConnectionBar } from '@/components/ConnectionBar'
import { SettingsForm } from '@/components/SettingsForm'
import { FallingLeaves } from '@/components/FallingLeaves'
import { Button } from '@/components/ui/button'

const MARQUEE_TEXT =
  '🍃 WELCOME TO LEAF SETTINGS v1.0 🍃 :: THE ULTIMATE PARAGLIDING VARIO CONFIGURATOR :: ' +
  "EST. 2025 :: BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 AT 800×600 :: 🍁 DON'T LEAF WITHOUT " +
  'CONFIGURING YOUR VARIO 🍁 :: PROUDLY LEAF-POWERED :: 🌿 UNDER CONSTRUCTION 🚧 :: ' +
  '🍃 NO LEAVES WERE HARMED IN THE MAKING OF THIS PAGE 🍃 :: '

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

      {/* z-index wrapper so UI sits above leaves */}
      <div className="flex flex-col flex-1" style={{ position: 'relative', zIndex: 1 }}>
        <ConnectionBar
          connectionState={connectionState}
          deviceName={deviceName}
          onConnect={connect}
          onDisconnect={disconnect}
        />

        {/* Marquee banner */}
        <div className="marquee-track">
          <span className="marquee-inner">{MARQUEE_TEXT}{MARQUEE_TEXT}</span>
        </div>

        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 space-y-4">
          {statusMessage && (
            <div
              className="text-sm px-4 py-3"
              style={{
                border: `2px solid ${statusKind === 'error' ? 'oklch(0.62 0.22 27)' : 'oklch(0.46 0.19 140)'}`,
                background: statusKind === 'error' ? 'oklch(0.14 0.06 27 / 0.5)' : 'oklch(0.13 0.05 145)',
                color: statusKind === 'error' ? 'oklch(0.77 0.18 27)' : 'oklch(0.75 0.28 140)',
                fontFamily: "'VT323', monospace",
                fontSize: '1.2rem',
                textShadow: `0 0 8px ${statusKind === 'error' ? 'oklch(0.62 0.22 27)' : 'oklch(0.75 0.28 140)'}`,
                boxShadow: `0 0 12px ${statusKind === 'error' ? 'oklch(0.62 0.22 27 / 0.3)' : 'oklch(0.46 0.19 140 / 0.3)'}`,
              }}
            >
              {statusKind === 'error' ? '⚠ ' : '🍃 '}{statusMessage}
            </div>
          )}

          {!isConnected && (
            <div className="text-center py-16 space-y-6">
              <div
                className="neon-text"
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '2.5rem',
                  lineHeight: 1.3,
                }}
              >
                🍃🍃🍃
              </div>
              <p style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.7rem',
                color: 'oklch(0.75 0.28 140)',
                textShadow: '0 0 12px oklch(0.75 0.28 140)',
                lineHeight: 2,
              }}>
                NO DEVICE CONNECTED
              </p>
              <p style={{
                fontFamily: "'VT323', monospace",
                fontSize: '1.3rem',
                color: 'oklch(0.62 0.17 140)',
                lineHeight: 1.6,
                maxWidth: '28rem',
                margin: '0 auto',
              }}>
                On your Leaf, navigate to{' '}
                <span style={{ color: 'oklch(0.86 0.19 88)', textShadow: '0 0 8px oklch(0.86 0.19 88)' }}>
                  System → Bluetooth → Settings
                </span>
                {' '}and note the 6-digit PIN. Then click CONNECT VIA BT above.
              </p>
              <div style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.45rem',
                color: 'oklch(0.46 0.19 140)',
                marginTop: '1rem',
              }}>
                <span className="blink">▮</span> AWAITING BLUETOOTH SIGNAL <span className="blink">▮</span>
              </div>
            </div>
          )}

          {isConnected && !settings && (
            <div className="text-center py-16 space-y-6">
              <div style={{ fontSize: '3rem' }}>🌿🍃🌿</div>
              <p style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '0.55rem',
                color: 'oklch(0.62 0.17 140)',
                lineHeight: 2,
              }}>
                DEVICE READY — AWAITING DOWNLOAD
              </p>
              <Button onClick={fetchSettings} disabled={isLoading} size="lg">
                {isLoading ? '🍃 DOWNLOADING...' : '>> READ SETTINGS <<'}
              </Button>
              {isLoading && (
                <p style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '1.1rem',
                  color: 'oklch(0.62 0.17 140)',
                }}>
                  <span className="blink">▮</span> transferring leaf data... <span className="blink">▮</span>
                </p>
              )}
            </div>
          )}

          {isConnected && settings && (
            <>
              <div className="flex justify-end">
                <Button variant="outline" size="sm" onClick={fetchSettings} disabled={isLoading}>
                  {isLoading ? '🍃 READING...' : '↺ REFRESH'}
                </Button>
              </div>
              <SettingsForm settings={settings} isLoading={isLoading} onApply={applySettings} />
            </>
          )}
        </main>

        {/* Geocities visitor counter */}
        <div className="visitor-counter">
          <div>🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃🍃</div>
          <div style={{ marginTop: '0.5rem' }}>
            YOU ARE VISITOR&nbsp;
            <span style={{ color: 'oklch(0.75 0.28 140)', textShadow: '0 0 10px oklch(0.75 0.28 140)' }}>
              #001,337
            </span>
          </div>
          <div style={{ marginTop: '0.5rem', color: 'oklch(0.46 0.19 140)' }}>
            LEAF SETTINGS © 2025 :: BEST VIEWED IN NETSCAPE NAVIGATOR :: 800×600
          </div>
          <div>🍂🍁🍃🌿🍂🍁🍃🌿🍂🍁🍃🌿🍂🍁🍃🌿🍂🍁🍃🌿</div>
        </div>
      </div>
    </div>
  )
}

export default App
