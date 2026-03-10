<script setup lang="ts">
import type { CycleKey, VisibleCycles } from '../types/cycles'
import { CYCLE_BUTTONS } from '../data/cycles'

defineProps<{
  visibleCycles: VisibleCycles
}>()

const emit = defineEmits<{
  toggle: [key: CycleKey]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-center">
    <button
      v-for="{ key, label, color } in CYCLE_BUTTONS"
      :key="key"
      class="flex items-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-semibold font-mono cursor-pointer border-[1.5px] transition-all duration-200"
      :style="{
        background: visibleCycles[key] ? color + '22' : 'transparent',
        borderColor: visibleCycles[key] ? color : '#333',
        color: visibleCycles[key] ? color : '#555',
      }"
      @click="emit('toggle', key)"
    >
      <span
        class="w-2 h-2 rounded-full shrink-0"
        :style="{ background: visibleCycles[key] ? color : '#444' }"
      />
      {{ label }}
    </button>
  </div>
</template>
