<script setup lang="ts">
import { LEGEND_ITEMS } from '../data/cycles'
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2.5 mt-4">
    <div
      v-for="item in LEGEND_ITEMS"
      :key="item.title"
      class="bg-card-inner rounded-lg py-2.5 px-3.5 border-l-[3px]"
      :style="{ borderLeftColor: item.color }"
    >
      <div class="text-xs font-bold mb-0.5" :style="{ color: item.color }">
        {{ item.title }}
      </div>
      <div class="text-[11px] text-text-muted leading-relaxed">
        {{ item.desc }}
      </div>
    </div>
  </div>
</template>
