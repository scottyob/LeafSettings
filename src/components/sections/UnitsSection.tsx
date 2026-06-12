import type { LeafSettings, PartialSettings } from '@/settings/types'
import { BoolRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function UnitsSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <BoolRow
        id="units_climb"
        label="Climb rate"
        falseLabel="m/s"
        trueLabel="fpm"
        value={settings.units_climb}
        onChange={(v) => onChange({ units_climb: v })}
      />
      <Separator />
      <BoolRow
        id="units_alt"
        label="Altitude"
        falseLabel="metres"
        trueLabel="feet"
        value={settings.units_alt}
        onChange={(v) => onChange({ units_alt: v })}
      />
      <Separator />
      <BoolRow
        id="units_temp"
        label="Temperature"
        falseLabel="°C"
        trueLabel="°F"
        value={settings.units_temp}
        onChange={(v) => onChange({ units_temp: v })}
      />
      <Separator />
      <BoolRow
        id="units_speed"
        label="Speed"
        falseLabel="km/h"
        trueLabel="mph"
        value={settings.units_speed}
        onChange={(v) => onChange({ units_speed: v })}
      />
      <Separator />
      <BoolRow
        id="units_heading"
        label="Heading"
        falseLabel="Degrees (e.g. 342°)"
        trueLabel="Cardinal (e.g. NNW)"
        value={settings.units_heading}
        onChange={(v) => onChange({ units_heading: v })}
      />
      <Separator />
      <BoolRow
        id="units_distance"
        label="Distance"
        falseLabel="km / m"
        trueLabel="miles / ft"
        value={settings.units_distance}
        onChange={(v) => onChange({ units_distance: v })}
      />
      <Separator />
      <BoolRow
        id="units_hours"
        label="Time format"
        falseLabel="24-hour"
        trueLabel="12-hour"
        value={settings.units_hours}
        onChange={(v) => onChange({ units_hours: v })}
      />
    </div>
  )
}
