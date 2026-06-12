import type { ChangeEvent } from 'react'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface BoolRowProps {
  id: string
  label: string
  description?: string
  falseLabel?: string
  trueLabel?: string
  value: boolean
  onChange: (v: boolean) => void
}

export function BoolRow({ id, label, description, falseLabel, trueLabel, value, onChange }: BoolRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1 min-w-0 pr-4">
        <Label htmlFor={id} className="font-medium cursor-pointer">
          {label}
        </Label>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        {(falseLabel || trueLabel) && (
          <p className="text-xs text-muted-foreground mt-0.5">
            Off: {falseLabel} · On: {trueLabel}
          </p>
        )}
      </div>
      <Switch id={id} checked={value} onCheckedChange={onChange} />
    </div>
  )
}

interface SelectOption {
  value: string | number
  label: string
}

interface SelectRowProps {
  id: string
  label: string
  description?: string
  value: number | string
  options: SelectOption[]
  onChange: (v: number | string) => void
  numeric?: boolean
}

export function SelectRow({ id, label, description, value, options, onChange, numeric = true }: SelectRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1 min-w-0 pr-4">
        <Label htmlFor={id} className="font-medium">
          {label}
        </Label>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <Select
        value={String(value)}
        onValueChange={(v: string | null) => { if (v !== null) onChange(numeric ? Number(v) : v) }}
      >
        <SelectTrigger id={id} className="w-40">
          <SelectValue>
            {(v: string) => options.find(o => String(o.value) === v)?.label ?? v}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={String(o.value)} value={String(o.value)}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

interface TextRowProps {
  id: string
  label: string
  description?: string
  value: string
  placeholder?: string
  onChange: (v: string) => void
}

export function TextRow({ id, label, description, value, placeholder, onChange }: TextRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1 min-w-0 pr-4">
        <Label htmlFor={id} className="font-medium">
          {label}
        </Label>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <Input
        id={id}
        className="w-48"
        value={value}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      />
    </div>
  )
}

interface RadioOption {
  value: boolean | number | string
  label: string
}

interface RadioRowProps {
  id: string
  label: string
  description?: string
  value: boolean | number | string
  options: [RadioOption, RadioOption, ...RadioOption[]]
  onChange: (v: boolean | number | string) => void
}

export function RadioRow({ id, label, description, value, options, onChange }: RadioRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1 min-w-0 pr-4">
        <Label className="font-medium">{label}</Label>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <div className="flex gap-3 items-center">
        {options.map((opt) => {
          const selected = value == opt.value
          return (
            <label key={String(opt.value)} className="radio-option">
              <span
                style={{
                  display: 'inline-block',
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  border: `2px solid oklch(${selected ? '0.22 0.08 145' : '0.33 0.08 140'})`,
                  background: selected ? 'oklch(0.22 0.08 145)' : 'oklch(0.84 0.06 112)',
                  boxShadow: selected ? 'inset 0 0 0 2px oklch(0.84 0.06 112)' : 'none',
                  flexShrink: 0,
                }}
              />
              <input
                type="radio"
                name={id}
                checked={selected}
                onChange={() => onChange(opt.value)}
                style={{ display: 'none' }}
              />
              <span>{opt.label}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

interface NumberRowProps {
  id: string
  label: string
  description?: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (v: number) => void
}

export function NumberRow({ id, label, description, value, min, max, step = 1, onChange }: NumberRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1 min-w-0 pr-4">
        <Label htmlFor={id} className="font-medium">
          {label}
        </Label>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <Input
        id={id}
        type="number"
        className="w-32"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
      />
    </div>
  )
}
