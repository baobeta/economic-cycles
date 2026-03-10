<script setup lang="ts">
import { computed } from 'vue'
import { useCycleData } from '../composables/useCycleData'
import { useChartInteraction } from '../composables/useChartInteraction'

import CycleControls from './CycleControls.vue'
import ZoomControls from './ZoomControls.vue'
import ChartCanvas from './ChartCanvas.vue'
import YearTooltip from './YearTooltip.vue'
import ChartLegend from './ChartLegend.vue'

const { bennerWave, sunspotWave, kondratievWave, getYearInfo } = useCycleData()
const { hoveredYear, visibleCycles, zoomRange, toggleCycle, setZoomRange, setHoveredYear } = useChartInteraction()

const yearInfo = computed(() =>
  hoveredYear.value !== null ? getYearInfo(hoveredYear.value) : []
)
</script>

<template>
  <div class="bg-bg min-h-screen px-4 py-6 font-mono text-text-primary">
    <div class="max-w-[1160px] mx-auto">
      <!-- Header -->
      <header class="text-center mb-7">
        <h1 class="text-2xl font-bold text-white tracking-tight m-0">
          SO SÁNH CÁC CHU KỲ KINH TẾ
        </h1>
        <p class="text-[13px] text-text-dim mt-1.5">
          Benner · Kondratiev · Sunspot · Shmita — 1920 → 2060
        </p>
      </header>

      <!-- Controls -->
      <CycleControls
        :visible-cycles="visibleCycles"
        class="mb-3"
        @toggle="toggleCycle"
      />

      <ZoomControls
        :zoom-range="zoomRange"
        class="mb-5"
        @update:zoom-range="setZoomRange"
      />

      <!-- Chart -->
      <ChartCanvas
        :benner-wave="bennerWave"
        :sunspot-wave="sunspotWave"
        :kondratiev-wave="kondratievWave"
        :visible-cycles="visibleCycles"
        :zoom-range="zoomRange"
        :hovered-year="hoveredYear"
        @update:hovered-year="setHoveredYear"
      />

      <!-- Tooltip -->
      <YearTooltip :year="hoveredYear" :year-info="yearInfo" />

      <!-- Legend -->
      <ChartLegend />

      <!-- Footer -->
      <p class="text-center mt-4 text-[10px] text-text-ghost">
        Di chuột lên biểu đồ để xem chi tiết từng năm · Chỉ mang tính tham khảo, không phải lời khuyên đầu tư
      </p>
    </div>
  </div>
</template>
