import type { LeafSettings, PartialSettings } from '@/settings/types'
import { TextRow } from '@/components/SettingRow'
import { Separator } from '@/components/ui/separator'

interface Props {
  settings: LeafSettings
  onChange: (patch: PartialSettings) => void
}

export function IgcSection({ settings, onChange }: Props) {
  return (
    <div className="space-y-0">
      <TextRow
        id="igc_pilotName"
        label="Pilot name"
        description="Written to IGC HFPLT header"
        value={settings.igc_pilotName}
        placeholder="Your name"
        onChange={(v) => onChange({ igc_pilotName: v })}
      />
      <Separator />
      <TextRow
        id="igc_gliderType"
        label="Glider type"
        description="Written to IGC HFGTY header"
        value={settings.igc_gliderType}
        placeholder="e.g. Ozone Enzo 3"
        onChange={(v) => onChange({ igc_gliderType: v })}
      />
      <Separator />
      <TextRow
        id="igc_gliderId"
        label="Glider ID"
        description="Registration or serial number (HFGID)"
        value={settings.igc_gliderId}
        placeholder="e.g. G-JANE"
        onChange={(v) => onChange({ igc_gliderId: v })}
      />
      <Separator />
      <TextRow
        id="igc_competitionId"
        label="Competition ID"
        description="Pilot number (HFCID) — omitted from IGC if empty"
        value={settings.igc_competitionId}
        placeholder="e.g. 42"
        onChange={(v) => onChange({ igc_competitionId: v })}
      />
      <Separator />
      <TextRow
        id="igc_competitionClass"
        label="Competition class"
        description="e.g. Open (HFCCL) — omitted from IGC if empty"
        value={settings.igc_competitionClass}
        placeholder="e.g. Open"
        onChange={(v) => onChange({ igc_competitionClass: v })}
      />
    </div>
  )
}
