import { computed } from 'vue'
import type { CyclePoint, YearInfo, KondratievPhaseName } from '../types/cycles'
import {
  YEAR_START, YEAR_END,
  bennerPanic, bennerGood, bennerHard,
  kondratievPhases, sunspotPeaks, sunspotTroughs,
  shmitaYears, majorEvents, COLORS,
} from '../data/cycles'

function interpolateCosine(before: { year: number; val: number }, after: { year: number; val: number }, year: number): number {
  if (before.year === after.year) return before.val
  const t = (year - before.year) / (after.year - before.year)
  return before.val + (after.val - before.val) * (0.5 - 0.5 * Math.cos(Math.PI * t))
}

function generateWaveFromKeyPoints(keyPoints: { year: number; val: number }[], yearStart: number, yearEnd: number): CyclePoint[] {
  const sorted = [...keyPoints].sort((a, b) => a.year - b.year)
  const points: CyclePoint[] = []

  for (let y = yearStart; y <= yearEnd; y++) {
    const before = sorted.filter(p => p.year <= y).pop() ?? sorted[0]!
    const after = sorted.find(p => p.year > y) ?? sorted[sorted.length - 1]!
    points.push({ year: y, value: interpolateCosine(before!, after!, y) })
  }

  return points
}

function generateBennerWave(yearStart: number, yearEnd: number): CyclePoint[] {
  const keyPoints = [
    ...bennerGood.map(y => ({ year: y, val: 1 })),
    ...bennerHard.map(y => ({ year: y, val: -1 })),
    ...bennerPanic.map(y => ({ year: y, val: -0.7 })),
  ]
  return generateWaveFromKeyPoints(keyPoints, yearStart, yearEnd)
}

function generateSunspotWave(yearStart: number, yearEnd: number): CyclePoint[] {
  const keyPoints = [
    ...sunspotPeaks.map(y => ({ year: y, val: 1 })),
    ...sunspotTroughs.map(y => ({ year: y, val: -1 })),
  ]
  return generateWaveFromKeyPoints(keyPoints, yearStart, yearEnd)
}

function generateKondratievWave(yearStart: number, yearEnd: number): CyclePoint[] {
  const phaseValues: Record<KondratievPhaseName, number> = {
    spring: 0.5,
    summer: 1,
    autumn: -0.3,
    winter: -1,
  }

  const points: CyclePoint[] = []
  for (let y = yearStart; y <= yearEnd; y++) {
    const phaseIdx = kondratievPhases.findIndex(p => y >= p.start && y < p.end)
    if (phaseIdx === -1) continue

    const phase = kondratievPhases[phaseIdx]!
    const t = (y - phase.start) / (phase.end - phase.start)
    const currentVal = phaseValues[phase.phase]
    const nextPhase = kondratievPhases[phaseIdx + 1]
    const nextVal = nextPhase ? phaseValues[nextPhase.phase] : currentVal
    const val = currentVal + (nextVal - currentVal) * (0.5 - 0.5 * Math.cos(Math.PI * t))
    points.push({ year: y, value: val })
  }

  return points
}

export function useCycleData() {
  const bennerWave = computed(() => generateBennerWave(YEAR_START, YEAR_END))
  const sunspotWave = computed(() => generateSunspotWave(YEAR_START, YEAR_END))
  const kondratievWave = computed(() => generateKondratievWave(YEAR_START, YEAR_END))

  function getYearInfo(year: number): YearInfo[] {
    const info: YearInfo[] = []

    if (bennerPanic.includes(year)) info.push({ text: 'Benner: Năm Khủng hoảng (A)', color: COLORS.benner })
    if (bennerGood.includes(year)) info.push({ text: 'Benner: Đỉnh cao - Nên bán (B)', color: COLORS.benner })
    if (bennerHard.includes(year)) info.push({ text: 'Benner: Đáy - Nên mua (C)', color: COLORS.benner })

    const kPhase = kondratievPhases.find(p => year >= p.start && year < p.end)
    if (kPhase) {
      const names: Record<KondratievPhaseName, string> = {
        spring: 'Xuân (tăng trưởng)',
        summer: 'Hạ (đỉnh)',
        autumn: 'Thu (suy giảm)',
        winter: 'Đông (khủng hoảng)',
      }
      info.push({ text: `Kondratiev: ${names[kPhase.phase]}`, color: COLORS.kondratiev })
    }

    if (sunspotPeaks.includes(year)) info.push({ text: 'Sunspot: Đỉnh hoạt động', color: COLORS.sunspot })
    if (sunspotTroughs.includes(year)) info.push({ text: 'Sunspot: Đáy hoạt động', color: COLORS.sunspot })
    if (shmitaYears.includes(year)) info.push({ text: 'Năm Shmita', color: COLORS.shmita })

    const evt = majorEvents.find(e => e.year === year)
    if (evt) info.push({ text: `Sự kiện: ${evt.label}`, color: COLORS.event })

    return info
  }

  return {
    bennerWave,
    sunspotWave,
    kondratievWave,
    getYearInfo,
  }
}
