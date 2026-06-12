import type { LeafSettings, PartialSettings } from '@/settings/types'
import { NumberRow, TextRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function FanetSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <NumberRow
        id="fanet_region"
        label="FANET region"
        description="0 = off. Regional code for FANET frequency band."
        value={settings.fanet_region}
        min={0}
        onChange={(v) => onChange({ fanet_region: v })}
      />
      <Separator />
      <TextRow
        id="fanet_address"
        label="FANET address"
        description="Device address — change with care"
        value={settings.fanet_address}
        placeholder="e.g. FB5F20"
        onChange={(v) => onChange({ fanet_address: v })}
      />
    </div>
  )
}
