import type { LeafSettings, PartialSettings } from '@/settings/types'
import { SINK_ALARM_MS, SINK_ALARM_FPM } from '@/settings/types'
import { BoolRow, RadioRow, SelectRow, NumberRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function VarioSection({ settings, onChange }: Props) {
  const sinkOptions = (settings.vario_sinkAlarm_units ? SINK_ALARM_FPM : SINK_ALARM_MS).map(
    (v) => ({
      value: v,
      label: v === 0 ? 'Off' : `${v} ${settings.vario_sinkAlarm_units ? 'fpm' : 'm/s'}`,
    }),
  )

  return (
    <div className="space-y-0">
      <RadioRow
        id="vario_sinkAlarm_units"
        label="Sink alarm units"
        description="Change units before changing the threshold"
        value={settings.vario_sinkAlarm_units}
        options={[{ value: false, label: 'm/s' }, { value: true, label: 'fpm' }]}
        onChange={(v) => onChange({ vario_sinkAlarm_units: v as boolean })}
      />
      <Separator />
      <SelectRow
        id="vario_sinkAlarm"
        label="Sink alarm threshold"
        value={settings.vario_sinkAlarm}
        options={sinkOptions}
        onChange={(v) => onChange({ vario_sinkAlarm: Number(v) })}
      />
      <Separator />
      <SelectRow
        id="vario_sensitivity"
        label="Sensitivity"
        description="1 = slowest (1 s avg), 5 = instant"
        value={settings.vario_sensitivity}
        options={[1, 2, 3, 4, 5].map((v) => ({ value: v, label: String(v) }))}
        onChange={(v) => onChange({ vario_sensitivity: Number(v) })}
      />
      <Separator />
      <SelectRow
        id="vario_climbAvg"
        label="Climb average"
        description="Averaging window in units of 5 s"
        value={settings.vario_climbAvg}
        options={[
          { value: 0, label: '0 s' },
          { value: 1, label: '5 s' },
          { value: 2, label: '10 s' },
          { value: 3, label: '15 s' },
        ]}
        onChange={(v) => onChange({ vario_climbAvg: Number(v) })}
      />
      <Separator />
      <NumberRow
        id="vario_climbStart"
        label="Climb start threshold"
        description="cm/s at which climb tone begins (0–20)"
        value={settings.vario_climbStart}
        min={0}
        max={20}
        onChange={(v) => onChange({ vario_climbStart: v })}
      />
      <Separator />
      <SelectRow
        id="vario_volume"
        label="Vario volume"
        value={settings.vario_volume}
        options={[
          { value: 0, label: 'Mute' },
          { value: 1, label: 'Low' },
          { value: 2, label: 'Medium' },
          { value: 3, label: 'High' },
        ]}
        onChange={(v) => onChange({ vario_volume: Number(v) })}
      />
      <Separator />
      <BoolRow
        id="vario_quietMode"
        label="Quiet mode"
        description="Suppress tones until flight recording starts"
        value={settings.vario_quietMode}
        onChange={(v) => onChange({ vario_quietMode: v })}
      />
      <Separator />
      <RadioRow
        id="vario_tones"
        label="Musical tones"
        value={settings.vario_tones}
        options={[{ value: false, label: 'Linear pitch' }, { value: true, label: 'Musical scale' }]}
        onChange={(v) => onChange({ vario_tones: v as boolean })}
      />
      <Separator />
      <SelectRow
        id="vario_liftyAir"
        label="Lifty air"
        description="Gentle tone when sink is below this (−0.1 m/s units)"
        value={settings.vario_liftyAir}
        options={[
          { value: 0, label: 'Off' },
          ...[-1, -2, -3, -4, -5, -6, -7, -8].map((v) => ({
            value: v,
            label: `${(v * 0.1).toFixed(1)} m/s`,
          })),
        ]}
        onChange={(v) => onChange({ vario_liftyAir: Number(v) })}
      />
      <Separator />
      <NumberRow
        id="vario_altSetting"
        label="QNH (inHg)"
        description="Altimeter barometric setting"
        value={settings.vario_altSetting}
        min={27}
        max={32}
        step={0.01}
        onChange={(v) => onChange({ vario_altSetting: v })}
      />
      <Separator />
      <BoolRow
        id="vario_altSyncToGPS"
        label="Sync altitude to GPS"
        description="Lock barometric altimeter to GPS altitude"
        value={settings.vario_altSyncToGPS}
        onChange={(v) => onChange({ vario_altSyncToGPS: v })}
      />
    </div>
  )
}
