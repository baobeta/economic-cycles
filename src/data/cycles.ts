import type { KondratievPhase, MajorEvent, ZoomPreset, CycleButton } from '../types/cycles'

export const YEAR_START = 1920
export const YEAR_END = 2060

// Benner Cycle data
export const bennerPanic = [1927, 1945, 1965, 1981, 1999, 2019, 2035, 2053] // A
export const bennerGood = [1926, 1935, 1945, 1953, 1962, 1972, 1980, 1989, 1999, 2007, 2016, 2026, 2034, 2043, 2053] // B
export const bennerHard = [1924, 1931, 1942, 1951, 1958, 1969, 1978, 1985, 1996, 2005, 2012, 2023, 2032, 2039, 2050, 2059] // C

// Kondratiev Waves (approximate 45-60 year super cycles)
export const kondratievPhases: KondratievPhase[] = [
  { start: 1920, end: 1929, phase: 'summer', label: 'Đỉnh' },
  { start: 1929, end: 1949, phase: 'winter', label: 'Đông' },
  { start: 1949, end: 1966, phase: 'spring', label: 'Xuân' },
  { start: 1966, end: 1982, phase: 'summer', label: 'Hạ' },
  { start: 1982, end: 2000, phase: 'autumn', label: 'Thu' },
  { start: 2000, end: 2020, phase: 'winter', label: 'Đông' },
  { start: 2020, end: 2035, phase: 'spring', label: 'Xuân' },
  { start: 2035, end: 2050, phase: 'summer', label: 'Hạ' },
  { start: 2050, end: 2060, phase: 'autumn', label: 'Thu' },
]

// Sunspot cycles (~11 years)
export const sunspotPeaks = [1917, 1928, 1937, 1947, 1958, 1968, 1979, 1989, 2000, 2014, 2025, 2036, 2047, 2058]
export const sunspotTroughs = [1923, 1933, 1944, 1954, 1964, 1976, 1986, 1996, 2008, 2019, 2032, 2043, 2054]

// Shmita years (every 7 years)
export const shmitaYears = [1923, 1930, 1937, 1944, 1951, 1958, 1965, 1972, 1979, 1986, 1993, 2000, 2007, 2014, 2021, 2028, 2035, 2042, 2049, 2056]

// Major real-world events for reference
export const majorEvents: MajorEvent[] = [
  { year: 1929, label: 'Đại Suy thoái' },
  { year: 1973, label: 'Khủng hoảng dầu' },
  { year: 1987, label: 'Black Monday' },
  { year: 2000, label: 'Dot-com' },
  { year: 2008, label: 'Khủng hoảng TC' },
  { year: 2020, label: 'COVID-19' },
]

// UI constants
export const COLORS = {
  benner: '#E8B931',
  kondratiev: '#D94F4F',
  sunspot: '#4FADCF',
  shmita: '#8B6DB0',
  event: '#FF6B6B',
} as const

export const ZOOM_PRESETS: ZoomPreset[] = [
  { label: 'Toàn bộ', range: [1920, 2060] },
  { label: '1920–1980', range: [1920, 1980] },
  { label: '1980–2030', range: [1980, 2030] },
  { label: '2020–2060', range: [2020, 2060] },
  { label: '2024–2040', range: [2024, 2040] },
]

export const CYCLE_BUTTONS: CycleButton[] = [
  { key: 'benner', label: 'Benner', color: COLORS.benner },
  { key: 'kondratiev', label: 'Kondratiev', color: COLORS.kondratiev },
  { key: 'sunspot', label: 'Sunspot', color: COLORS.sunspot },
  { key: 'shmita', label: 'Shmita', color: COLORS.shmita },
]

export const LEGEND_ITEMS = [
  { color: COLORS.benner, title: 'Chu kỳ Benner (1875)', desc: 'A = Khủng hoảng | B = Đỉnh (bán) | C = Đáy (mua). Chu kỳ 18-20-16 năm.' },
  { color: COLORS.kondratiev, title: 'Sóng Kondratiev', desc: 'Chu kỳ dài 40–60 năm: Xuân → Hạ → Thu → Đông.' },
  { color: COLORS.sunspot, title: 'Chu kỳ Sunspot', desc: 'Chu kỳ ~11 năm vết đen Mặt Trời, tương quan với hoạt động kinh tế.' },
  { color: COLORS.shmita, title: 'Năm Shmita', desc: 'Mỗi 7 năm trong lịch Hebrew. Tương quan với suy thoái thị trường.' },
] as const
