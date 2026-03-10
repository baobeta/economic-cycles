import { computed, type Ref } from 'vue'
import type { CyclePoint, ZoomRange } from '../types/cycles'

const CHART_WIDTH = 1100
const CHART_HEIGHT = 420
const PADDING = { top: 40, right: 30, bottom: 50, left: 50 }

export function useChartScales(zoomRange: Ref<ZoomRange>) {
  const innerW = CHART_WIDTH - PADDING.left - PADDING.right
  const innerH = CHART_HEIGHT - PADDING.top - PADDING.bottom

  function xScale(year: number): number {
    return PADDING.left + ((year - zoomRange.value[0]) / (zoomRange.value[1] - zoomRange.value[0])) * innerW
  }

  function yScale(val: number): number {
    return PADDING.top + ((1 - val) / 2) * innerH
  }

  function toPath(points: CyclePoint[]): string {
    const filtered = points.filter(p => p.year >= zoomRange.value[0] && p.year <= zoomRange.value[1])
    return filtered
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xScale(p.year).toFixed(1)},${yScale(p.value).toFixed(1)}`)
      .join(' ')
  }

  function toArea(points: CyclePoint[], baseY = 0): string {
    const filtered = points.filter(p => p.year >= zoomRange.value[0] && p.year <= zoomRange.value[1])
    if (filtered.length === 0) return ''

    const linePart = filtered
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xScale(p.year).toFixed(1)},${yScale(p.value).toFixed(1)}`)
      .join(' ')

    const lastPoint = filtered[filtered.length - 1]!
    const firstPoint = filtered[0]!
    const bottomPart = `L${xScale(lastPoint.year).toFixed(1)},${yScale(baseY)} L${xScale(firstPoint.year).toFixed(1)},${yScale(baseY)} Z`
    return linePart + bottomPart
  }

  const yearTicks = computed(() => {
    const range = zoomRange.value[1] - zoomRange.value[0]
    const step = range > 80 ? 10 : range > 40 ? 5 : 2
    const ticks: number[] = []
    for (let y = Math.ceil(zoomRange.value[0] / step) * step; y <= zoomRange.value[1]; y += step) {
      ticks.push(y)
    }
    return ticks
  })

  return {
    chartWidth: CHART_WIDTH,
    chartHeight: CHART_HEIGHT,
    padding: PADDING,
    xScale,
    yScale,
    toPath,
    toArea,
    yearTicks,
  }
}
