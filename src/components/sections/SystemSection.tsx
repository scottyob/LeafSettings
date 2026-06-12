import type { LeafSettings, PartialSettings } from '@/settings/types'
import { AUTO_OFF_VALUES } from '@/settings/types'
import { BoolRow, SelectRow, NumberRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

const autoOffOptions = AUTO_OFF_VALUES.map((v) => ({
  value: v,
  label: v === 0 ? 'Disabled' : `${v} min`,
}))

export function SystemSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <NumberRow
        id="system_timeZone"
        label="Time zone"
        description="Minutes from UTC (e.g. UTC−8 = −480, UTC+5:30 = 330)"
        value={settings.system_timeZone}
        min={-720}
        max={840}
        step={15}
        onChange={(v) => onChange({ system_timeZone: v })}
      />
      <Separator />
      <SelectRow
        id="system_volume"
        label="System volume"
        description="UI / system sounds"
        value={settings.system_volume}
        options={[
          { value: 0, label: 'Mute' },
          { value: 1, label: 'Low' },
          { value: 2, label: 'Medium' },
          { value: 3, label: 'High' },
        ]}
        onChange={(v) => onChange({ system_volume: Number(v) })}
      />
      <Separator />
      <BoolRow
        id="system_ecoMode"
        label="Eco mode"
        description="Low-power mode"
        value={settings.system_ecoMode}
        onChange={(v) => onChange({ system_ecoMode: v })}
      />
      <Separator />
      <SelectRow
        id="system_autoOff"
        label="Auto power-off"
        value={settings.system_autoOff}
        options={autoOffOptions}
        onChange={(v) => onChange({ system_autoOff: Number(v) })}
      />
      <Separator />
      <BoolRow
        id="system_wifiOn"
        label="WiFi on at boot"
        value={settings.system_wifiOn}
        onChange={(v) => onChange({ system_wifiOn: v })}
      />
      <Separator />
      <BoolRow
        id="system_bluetoothOn"
        label="Bluetooth on at boot"
        value={settings.system_bluetoothOn}
        onChange={(v) => onChange({ system_bluetoothOn: v })}
      />
      <Separator />
      <BoolRow
        id="system_showWarning"
        label="Show startup warning"
        value={settings.system_showWarning}
        onChange={(v) => onChange({ system_showWarning: v })}
      />
    </div>
  )
}
