import type { LeafSettings, PartialSettings } from '@/settings/types'
import { RadioRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function UnitsSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <RadioRow
        id="units_climb"
        label="Climb rate"
        value={settings.units_climb}
        options={[{ value: false, label: 'm/s' }, { value: true, label: 'fpm' }]}
        onChange={(v) => onChange({ units_climb: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_alt"
        label="Altitude"
        value={settings.units_alt}
        options={[{ value: false, label: 'metres' }, { value: true, label: 'feet' }]}
        onChange={(v) => onChange({ units_alt: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_temp"
        label="Temperature"
        value={settings.units_temp}
        options={[{ value: false, label: '°C' }, { value: true, label: '°F' }]}
        onChange={(v) => onChange({ units_temp: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_speed"
        label="Speed"
        value={settings.units_speed}
        options={[{ value: false, label: 'km/h' }, { value: true, label: 'mph' }]}
        onChange={(v) => onChange({ units_speed: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_heading"
        label="Heading"
        value={settings.units_heading}
        options={[{ value: false, label: 'Degrees (e.g. 342°)' }, { value: true, label: 'Cardinal (e.g. NNW)' }]}
        onChange={(v) => onChange({ units_heading: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_distance"
        label="Distance"
        value={settings.units_distance}
        options={[{ value: false, label: 'km / m' }, { value: true, label: 'miles / ft' }]}
        onChange={(v) => onChange({ units_distance: v as boolean })}
      />
      <Separator />
      <RadioRow
        id="units_hours"
        label="Time format"
        value={settings.units_hours}
        options={[{ value: false, label: '24-hour' }, { value: true, label: '12-hour' }]}
        onChange={(v) => onChange({ units_hours: v as boolean })}
      />
    </div>
  )
}
