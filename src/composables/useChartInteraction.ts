import { ref } from 'vue'
import type { CycleKey, VisibleCycles, ZoomRange } from '../types/cycles'

export function useChartInteraction() {
  const hoveredYear = ref<number | null>(null)

  const visibleCycles = ref<VisibleCycles>({
    benner: true,
    kondratiev: true,
    sunspot: true,
    shmita: true,
  })

  const zoomRange = ref<ZoomRange>([1920, 2060])

  function toggleCycle(key: CycleKey) {
    visibleCycles.value[key] = !visibleCycles.value[key]
  }

  function setZoomRange(range: ZoomRange) {
    zoomRange.value = range
  }

  function setHoveredYear(year: number | null) {
    hoveredYear.value = year
  }

  return {
    hoveredYear,
    visibleCycles,
    zoomRange,
    toggleCycle,
    setZoomRange,
    setHoveredYear,
  }
}
