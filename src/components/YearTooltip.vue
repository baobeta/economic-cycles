<script setup lang="ts">
import type { YearInfo } from '../types/cycles'

defineProps<{
  year: number | null
  yearInfo: YearInfo[]
}>()
</script>

<template>
  <Transition name="fade">
    <div
      v-if="year !== null"
      class="bg-card border border-border rounded-lg px-4 py-3 mt-2.5 min-h-[40px]"
    >
      <div class="text-sm font-bold text-white mb-1.5">Năm {{ year }}</div>
      <template v-if="yearInfo.length > 0">
        <div
          v-for="(info, i) in yearInfo"
          :key="i"
          class="text-xs mb-0.5 flex items-center gap-1.5"
          :style="{ color: info.color }"
        >
          <span
            class="w-1.5 h-1.5 rounded-full shrink-0"
            :style="{ background: info.color }"
          />
          {{ info.text }}
        </div>
      </template>
      <div v-else class="text-xs text-text-faint">
        Không có sự kiện chu kỳ đặc biệt
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
