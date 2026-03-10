<script setup lang="ts">
import type { ZoomRange } from '../types/cycles'
import { ZOOM_PRESETS } from '../data/cycles'

const props = defineProps<{
  zoomRange: ZoomRange
}>()

const emit = defineEmits<{
  'update:zoomRange': [range: ZoomRange]
}>()

function isActive(range: ZoomRange): boolean {
  return props.zoomRange[0] === range[0] && props.zoomRange[1] === range[1]
}
</script>

<template>
  <div class="flex flex-wrap gap-1.5 justify-center">
    <button
      v-for="preset in ZOOM_PRESETS"
      :key="preset.label"
      class="rounded-[5px] px-3 py-1 text-[11px] font-mono cursor-pointer border transition-all duration-200"
      :class="isActive(preset.range)
        ? 'bg-[#2A2F38] border-[#4A5060] text-white'
        : 'bg-transparent border-[#2A2F38] text-text-faint hover:border-[#4A5060]'"
      @click="emit('update:zoomRange', preset.range)"
    >
      {{ preset.label }}
    </button>
  </div>
</template>
