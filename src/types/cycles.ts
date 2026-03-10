export interface CyclePoint {
  year: number
  value: number
}

export type KondratievPhaseName = 'spring' | 'summer' | 'autumn' | 'winter'

export interface KondratievPhase {
  start: number
  end: number
  phase: KondratievPhaseName
  label: string
}

export interface MajorEvent {
  year: number
  label: string
}

export interface YearInfo {
  text: string
  color: string
}

export type CycleKey = 'benner' | 'kondratiev' | 'sunspot' | 'shmita'

export type VisibleCycles = Record<CycleKey, boolean>

export type ZoomRange = [number, number]

export interface ZoomPreset {
  label: string
  range: ZoomRange
}

export interface CycleButton {
  key: CycleKey
  label: string
  color: string
}
