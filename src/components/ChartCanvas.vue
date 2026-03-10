<script setup lang="ts">
import { computed } from 'vue'
import type { CyclePoint, VisibleCycles, ZoomRange } from '../types/cycles'
import {
  bennerPanic, bennerGood, bennerHard,
  shmitaYears, majorEvents, COLORS,
} from '../data/cycles'
import { useChartScales } from '../composables/useChartScales'
import { toRef } from 'vue'

const props = defineProps<{
  bennerWave: CyclePoint[]
  sunspotWave: CyclePoint[]
  kondratievWave: CyclePoint[]
  visibleCycles: VisibleCycles
  zoomRange: ZoomRange
  hoveredYear: number | null
}>()

const emit = defineEmits<{
  'update:hoveredYear': [year: number | null]
}>()

const zoomRangeRef = toRef(props, 'zoomRange')
const { chartWidth, chartHeight, padding, xScale, yScale, toPath, toArea, yearTicks } = useChartScales(zoomRangeRef)

const shmitaInRange = computed(() =>
  shmitaYears.filter(y => y >= props.zoomRange[0] && y <= props.zoomRange[1])
)

const eventsInRange = computed(() =>
  majorEvents.filter(e => e.year >= props.zoomRange[0] && e.year <= props.zoomRange[1])
)

const bennerGoodInRange = computed(() =>
  bennerGood.filter(y => y >= props.zoomRange[0] && y <= props.zoomRange[1])
)

const bennerHardInRange = computed(() =>
  bennerHard.filter(y => y >= props.zoomRange[0] && y <= props.zoomRange[1])
)

const bennerPanicInRange = computed(() =>
  bennerPanic.filter(y => y >= props.zoomRange[0] && y <= props.zoomRange[1])
)

function handleMouseMove(e: MouseEvent) {
  const svg = e.currentTarget as SVGSVGElement
  const rect = svg.getBoundingClientRect()
  const x = e.clientX - rect.left
  const svgX = (x / rect.width) * chartWidth
  const innerW = chartWidth - padding.left - padding.right
  const year = Math.round(props.zoomRange[0] + ((svgX - padding.left) / innerW) * (props.zoomRange[1] - props.zoomRange[0]))
  if (year >= props.zoomRange[0] && year <= props.zoomRange[1]) {
    emit('update:hoveredYear', year)
  } else {
    emit('update:hoveredYear', null)
  }
}
</script>

<template>
  <div class="bg-card rounded-xl p-4 pb-2 border border-border overflow-hidden">
    <svg
      width="100%"
      :viewBox="`0 0 ${chartWidth} ${chartHeight}`"
      class="block"
      @mousemove="handleMouseMove"
      @mouseleave="emit('update:hoveredYear', null)"
    >
      <defs>
        <linearGradient id="bennerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="COLORS.benner" stop-opacity="0.18" />
          <stop offset="100%" :stop-color="COLORS.benner" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="kondGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="COLORS.kondratiev" stop-opacity="0.12" />
          <stop offset="100%" :stop-color="COLORS.kondratiev" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="COLORS.sunspot" stop-opacity="0.1" />
          <stop offset="100%" :stop-color="COLORS.sunspot" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Grid -->
      <g v-for="y in yearTicks" :key="y">
        <line
          :x1="xScale(y)" :y1="padding.top"
          :x2="xScale(y)" :y2="chartHeight - padding.bottom"
          :stroke="y % 10 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)'"
          stroke-width="1"
        />
        <text
          :x="xScale(y)" :y="chartHeight - padding.bottom + 18"
          fill="#A0A0A0" font-size="10" text-anchor="middle" font-family="inherit"
        >{{ y }}</text>
      </g>

      <!-- Zero line -->
      <line
        :x1="padding.left" :y1="yScale(0)"
        :x2="chartWidth - padding.right" :y2="yScale(0)"
        stroke="rgba(255,255,255,0.15)" stroke-width="1" stroke-dasharray="4,4"
      />
      <text :x="padding.left - 8" :y="yScale(1) + 4" fill="#666" font-size="9" text-anchor="end" font-family="inherit">Đỉnh</text>
      <text :x="padding.left - 8" :y="yScale(0) + 4" fill="#666" font-size="9" text-anchor="end" font-family="inherit">0</text>
      <text :x="padding.left - 8" :y="yScale(-1) + 4" fill="#666" font-size="9" text-anchor="end" font-family="inherit">Đáy</text>

      <!-- Shmita vertical lines -->
      <g v-if="visibleCycles.shmita">
        <g v-for="y in shmitaInRange" :key="`sh-${y}`">
          <line
            :x1="xScale(y)" :y1="padding.top"
            :x2="xScale(y)" :y2="chartHeight - padding.bottom"
            :stroke="COLORS.shmita" stroke-width="1.5" stroke-dasharray="3,5" opacity="0.5"
          />
          <text
            :x="xScale(y)" :y="padding.top - 6"
            :fill="COLORS.shmita" font-size="8" text-anchor="middle" opacity="0.7" font-family="inherit"
          >{{ y }}</text>
        </g>
      </g>

      <!-- Major events -->
      <g v-for="evt in eventsInRange" :key="`ev-${evt.year}`">
        <line
          :x1="xScale(evt.year)" :y1="padding.top"
          :x2="xScale(evt.year)" :y2="chartHeight - padding.bottom"
          :stroke="COLORS.event" stroke-width="1" stroke-dasharray="2,3" opacity="0.5"
        />
        <circle
          :cx="xScale(evt.year)" :cy="chartHeight - padding.bottom + 34"
          r="3" :fill="COLORS.event" opacity="0.8"
        />
        <text
          :x="xScale(evt.year)" :y="chartHeight - padding.bottom + 38"
          :fill="COLORS.event" font-size="8" text-anchor="middle" opacity="0.8" font-family="inherit"
        >{{ evt.label }}</text>
      </g>

      <!-- Area fills -->
      <path v-if="visibleCycles.benner" :d="toArea(bennerWave)" fill="url(#bennerGrad)" />
      <path v-if="visibleCycles.kondratiev" :d="toArea(kondratievWave)" fill="url(#kondGrad)" />
      <path v-if="visibleCycles.sunspot" :d="toArea(sunspotWave)" fill="url(#sunGrad)" />

      <!-- Wave lines -->
      <path v-if="visibleCycles.kondratiev" :d="toPath(kondratievWave)" fill="none" :stroke="COLORS.kondratiev" stroke-width="2.2" opacity="0.85" />
      <path v-if="visibleCycles.sunspot" :d="toPath(sunspotWave)" fill="none" :stroke="COLORS.sunspot" stroke-width="1.8" opacity="0.75" />
      <path v-if="visibleCycles.benner" :d="toPath(bennerWave)" fill="none" :stroke="COLORS.benner" stroke-width="2.5" />

      <!-- Benner key points: B (good/sell) -->
      <g v-if="visibleCycles.benner">
        <g v-for="y in bennerGoodInRange" :key="`bg-${y}`">
          <circle :cx="xScale(y)" :cy="yScale(1)" r="4" :fill="COLORS.benner" stroke="#0D1117" stroke-width="1.5" />
          <text :x="xScale(y)" :y="yScale(1) - 8" :fill="COLORS.benner" font-size="8" text-anchor="middle" font-weight="bold" font-family="inherit">B</text>
        </g>

        <!-- C (hard/buy) -->
        <g v-for="y in bennerHardInRange" :key="`bh-${y}`">
          <circle :cx="xScale(y)" :cy="yScale(-1)" r="4" :fill="COLORS.benner" stroke="#0D1117" stroke-width="1.5" />
          <text :x="xScale(y)" :y="yScale(-1) + 14" :fill="COLORS.benner" font-size="8" text-anchor="middle" font-weight="bold" font-family="inherit">C</text>
        </g>

        <!-- A (panic) -->
        <g v-for="y in bennerPanicInRange" :key="`bp-${y}`">
          <circle :cx="xScale(y)" :cy="yScale(-0.7)" r="5" fill="none" :stroke="COLORS.benner" stroke-width="2" />
          <text :x="xScale(y)" :y="yScale(-0.7) - 9" :fill="COLORS.benner" font-size="8" text-anchor="middle" font-weight="bold" font-family="inherit">A</text>
        </g>
      </g>

      <!-- Hover line -->
      <g v-if="hoveredYear !== null">
        <line
          :x1="xScale(hoveredYear)" :y1="padding.top"
          :x2="xScale(hoveredYear)" :y2="chartHeight - padding.bottom"
          stroke="#FFF" stroke-width="1" opacity="0.3"
        />
        <text
          :x="xScale(hoveredYear)" :y="padding.top - 8"
          fill="#FFF" font-size="11" text-anchor="middle" font-weight="bold" font-family="inherit"
        >{{ hoveredYear }}</text>
      </g>
    </svg>
  </div>
</template>
