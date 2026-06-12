import type { LeafSettings, PartialSettings } from '@/settings/types'
import { BoolRow, SelectRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function GpsSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <SelectRow
        id="gpsMode"
        label="GPS mode"
        value={settings.gpsMode}
        options={[
          { value: 0, label: 'Off' },
          { value: 1, label: 'On' },
          { value: 2, label: 'Power-save' },
        ]}
        onChange={(v) => onChange({ gpsMode: Number(v) })}
      />
      <Separator />
      <BoolRow
        id="distanceFlownType"
        label="Distance type"
        falseLabel="XC (straight-line)"
        trueLabel="Path (odometer)"
        value={settings.distanceFlownType}
        onChange={(v) => onChange({ distanceFlownType: v })}
      />
      <Separator />
      <BoolRow
        id="log_saveTrack"
        label="Save track log"
        value={settings.log_saveTrack}
        onChange={(v) => onChange({ log_saveTrack: v })}
      />
      <Separator />
      <BoolRow
        id="log_autoStart"
        label="Auto-start recording"
        description="Start recording automatically when airborne"
        value={settings.log_autoStart}
        onChange={(v) => onChange({ log_autoStart: v })}
      />
      <Separator />
      <BoolRow
        id="log_autoStop"
        label="Auto-stop recording"
        description="Stop recording automatically when landed"
        value={settings.log_autoStop}
        onChange={(v) => onChange({ log_autoStop: v })}
      />
      <Separator />
      <SelectRow
        id="log_format"
        label="Log format"
        value={settings.log_format}
        options={[
          { value: 0, label: 'IGC' },
          { value: 1, label: 'KML' },
        ]}
        onChange={(v) => onChange({ log_format: Number(v) })}
      />
    </div>
  )
}
