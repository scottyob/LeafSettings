import type { LeafSettings, PartialSettings } from '@/settings/types'
import { BoolRow, SelectRow, NumberRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

const altTypeOptions = [
  { value: 0, label: 'Barometric' },
  { value: 1, label: 'GPS' },
  { value: 2, label: 'AGL (estimated)' },
]

export function DisplaySection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <NumberRow
        id="disp_contrast"
        label="Contrast"
        description="1–20"
        value={settings.disp_contrast}
        min={1}
        max={20}
        onChange={(v) => onChange({ disp_contrast: v })}
      />
      <Separator />
      <NumberRow
        id="startPage"
        label="Start page"
        description="Page index shown at boot"
        value={settings.startPage}
        min={0}
        onChange={(v) => onChange({ startPage: v })}
      />
      <Separator />
      <SelectRow
        id="disp_navPageAltType"
        label="Nav page altitude"
        value={settings.disp_navPageAltType}
        options={altTypeOptions}
        onChange={(v) => onChange({ disp_navPageAltType: Number(v) })}
      />
      <Separator />
      <SelectRow
        id="disp_thmPageAltType"
        label="Thermal page altitude (primary)"
        value={settings.disp_thmPageAltType}
        options={altTypeOptions}
        onChange={(v) => onChange({ disp_thmPageAltType: Number(v) })}
      />
      <Separator />
      <SelectRow
        id="disp_thmPageAlt2Type"
        label="Thermal page altitude (secondary)"
        value={settings.disp_thmPageAlt2Type}
        options={altTypeOptions}
        onChange={(v) => onChange({ disp_thmPageAlt2Type: Number(v) })}
      />
      <Separator />
      <NumberRow
        id="disp_thmPageUser1"
        label="Thermal page user field 1"
        value={settings.disp_thmPageUser1}
        min={0}
        onChange={(v) => onChange({ disp_thmPageUser1: v })}
      />
      <Separator />
      <NumberRow
        id="disp_thmPageUser2"
        label="Thermal page user field 2"
        value={settings.disp_thmPageUser2}
        min={0}
        onChange={(v) => onChange({ disp_thmPageUser2: v })}
      />
      <Separator />
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide py-2">Visible pages</p>
      <BoolRow
        id="disp_showSimplePage"
        label="Simple page"
        value={settings.disp_showSimplePage}
        onChange={(v) => onChange({ disp_showSimplePage: v })}
      />
      <Separator />
      <BoolRow
        id="disp_showThmPage"
        label="Thermal page"
        value={settings.disp_showThmPage}
        onChange={(v) => onChange({ disp_showThmPage: v })}
      />
      <Separator />
      <BoolRow
        id="disp_showThmAdvPage"
        label="Advanced thermal page"
        value={settings.disp_showThmAdvPage}
        onChange={(v) => onChange({ disp_showThmAdvPage: v })}
      />
      <Separator />
      <BoolRow
        id="disp_showNavPage"
        label="Navigation page"
        value={settings.disp_showNavPage}
        onChange={(v) => onChange({ disp_showNavPage: v })}
      />
      <Separator />
      <BoolRow
        id="disp_showDebugPage"
        label="Debug page"
        value={settings.disp_showDebugPage}
        onChange={(v) => onChange({ disp_showDebugPage: v })}
      />
    </div>
  )
}
