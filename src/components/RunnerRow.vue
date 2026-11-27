<script setup lang="ts">
import type { Runner } from '@/types/race'

defineProps<{ runner: Runner; raceId: number }>()
</script>

<template>
  <li class="flex items-center gap-2 border-b border-gray-200 px-2.5 py-2 last:border-b-0">
    <img v-if="runner.silk" :src="`/images/silks/${runner.silk}`" alt="" class="size-[18px] shrink-0" />
    <span class="flex-1">{{ runner.name }}</span>
    <a
      :href="`http://www.racebets.com/bet/${raceId}`"
      class="min-w-8 rounded-sm border border-odds-border bg-linear-to-b from-odds-from to-odds-to px-1.5 py-0.5 text-center font-bold text-[#333] hover:brightness-105"
    >
      {{ runner.odds }}
    </a>
  </li>
</template>