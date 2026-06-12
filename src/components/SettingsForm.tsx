import { useState, useEffect, type ChangeEvent } from 'react'
import type { LeafSettings, PartialSettings } from '@/settings/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { VarioSection } from '@/components/sections/VarioSection'
import { GpsSection } from '@/components/sections/GpsSection'
import { IgcSection } from '@/components/sections/IgcSection'
import { SystemSection } from '@/components/sections/SystemSection'
import { DisplaySection } from '@/components/sections/DisplaySection'
import { UnitsSection } from '@/components/sections/UnitsSection'
import { FanetSection } from '@/components/sections/FanetSection'

interface Props {
  settings: LeafSettings
  isLoading: boolean
  onApply: (pin: number, changes: PartialSettings) => void
}

export function SettingsForm({ settings, isLoading, onApply }: Props) {
  const [draft, setDraft] = useState<LeafSettings>(settings)
  const [pin, setPin] = useState('')

  useEffect(() => {
    setDraft(settings)
  }, [settings])

  const patch = (changes: PartialSettings) => setDraft((d) => ({ ...d, ...changes }))

  const handleApply = () => {
    const pinNum = parseInt(pin, 10)
    // Compute only changed fields
    const changed: PartialSettings = {}
    for (const key of Object.keys(draft) as Array<keyof LeafSettings>) {
      if (key === 'macAddress') continue
      if ((draft[key] as unknown) !== (settings[key] as unknown)) {
        ;(changed as Record<string, unknown>)[key] = draft[key]
      }
    }
    if (Object.keys(changed).length === 0) return
    onApply(pinNum, changed)
  }

  const hasChanges = Object.keys(draft).some(
    (k) => k !== 'macAddress' && (draft[k as keyof LeafSettings] as unknown) !== (settings[k as keyof LeafSettings] as unknown),
  )

  return (
    <div className="space-y-6">
      <Tabs defaultValue="vario">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="vario">Vario</TabsTrigger>
          <TabsTrigger value="gps">GPS &amp; Log</TabsTrigger>
          <TabsTrigger value="igc">IGC</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="units">Units</TabsTrigger>
          <TabsTrigger value="fanet">FANET</TabsTrigger>
        </TabsList>

        <TabsContent value="vario">
          <Card><CardHeader><CardTitle>Vario</CardTitle></CardHeader><CardContent><VarioSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="gps">
          <Card><CardHeader><CardTitle>GPS &amp; Track Log</CardTitle></CardHeader><CardContent><GpsSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="igc">
          <Card><CardHeader><CardTitle>IGC Pilot &amp; Glider Info</CardTitle></CardHeader><CardContent><IgcSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="system">
          <Card><CardHeader><CardTitle>System</CardTitle></CardHeader><CardContent><SystemSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="display">
          <Card><CardHeader><CardTitle>Display</CardTitle></CardHeader><CardContent><DisplaySection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="units">
          <Card><CardHeader><CardTitle>Units</CardTitle></CardHeader><CardContent><UnitsSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="fanet">
          <Card><CardHeader><CardTitle>FANET</CardTitle></CardHeader><CardContent><FanetSection settings={draft} onChange={patch} /></CardContent></Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-end gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="pin">PIN (from device display)</Label>
              <Input
                id="pin"
                type="number"
                placeholder="123456"
                className="w-36"
                value={pin}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPin(e.target.value)}
              />
            </div>
            <Button
              onClick={handleApply}
              disabled={isLoading || !hasChanges || pin.length < 6}
              className="min-w-32"
            >
              {isLoading ? 'Saving…' : 'Apply Settings'}
            </Button>
            {settings.macAddress && (
              <p className="text-xs text-muted-foreground ml-auto self-center">
                MAC: {settings.macAddress}
              </p>
            )}
          </div>
          {hasChanges && (
            <p className="text-xs text-muted-foreground mt-2">
              You have unsaved changes. Enter the 6-digit PIN shown on the device and click Apply.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
