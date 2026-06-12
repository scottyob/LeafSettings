export interface LeafSettings {
  // Vario
  vario_sinkAlarm: number
  vario_sinkAlarm_units: boolean
  vario_sensitivity: number
  vario_climbAvg: number
  vario_climbStart: number
  vario_volume: number
  vario_quietMode: boolean
  vario_tones: boolean
  vario_liftyAir: number
  vario_altSetting: number
  vario_altSyncToGPS: boolean

  // GPS & Track Log
  distanceFlownType: boolean
  gpsMode: number
  log_saveTrack: boolean
  log_autoStart: boolean
  log_autoStop: boolean
  log_format: number

  // IGC
  igc_pilotName: string
  igc_gliderType: string
  igc_gliderId: string
  igc_competitionId: string
  igc_competitionClass: string

  // System
  system_timeZone: number
  system_volume: number
  system_ecoMode: boolean
  system_autoOff: number
  system_wifiOn: boolean
  system_bluetoothOn: boolean
  system_showWarning: boolean

  // Display
  disp_contrast: number
  disp_navPageAltType: number
  disp_thmPageAltType: number
  disp_thmPageAlt2Type: number
  disp_thmPageUser1: number
  disp_thmPageUser2: number
  disp_showDebugPage: boolean
  disp_showSimplePage: boolean
  disp_showThmPage: boolean
  disp_showThmAdvPage: boolean
  disp_showNavPage: boolean
  startPage: number

  // FANET
  fanet_region: number
  fanet_address: string

  // Units
  units_climb: boolean
  units_alt: boolean
  units_temp: boolean
  units_speed: boolean
  units_heading: boolean
  units_distance: boolean
  units_hours: boolean

  // Read-only
  macAddress: string
}

export type PartialSettings = Partial<Omit<LeafSettings, 'macAddress'>>

export interface ApplyCommand {
  op: 'apply'
  pin: number
  settings: PartialSettings
}

export interface GetCommand {
  op: 'get'
}

export interface OkResponse {
  ok: true
}

export interface ErrorResponse {
  ok: false
  error: string
}

export type DeviceResponse = LeafSettings | OkResponse | ErrorResponse

export function isErrorResponse(r: DeviceResponse): r is ErrorResponse {
  return (r as ErrorResponse).ok === false
}

export function isOkResponse(r: DeviceResponse): r is OkResponse {
  return (r as OkResponse).ok === true
}

export function isSettingsResponse(r: DeviceResponse): r is LeafSettings {
  return 'vario_volume' in r
}

// Valid sink alarm values per unit system
export const SINK_ALARM_MS = [0, -1.2, -1.4, -1.6, -1.8, -2.0, -2.5, -3.0, -4.0, -5.0, -6.0]
export const SINK_ALARM_FPM = [0, -240, -280, -320, -360, -400, -500, -600, -800, -1000, -1200]
export const AUTO_OFF_VALUES = [0, 1, 5, 10, 15, 30, 45, 60]
