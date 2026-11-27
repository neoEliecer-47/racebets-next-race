<script setup lang="ts">
import { betUrl } from '@/constants'
import type { Runner } from '@/types/race'

defineProps<{ runner: Runner; raceId: number }>()
</script>

<template>
  <li class="flex items-center gap-2 border-b border-gray-200 px-2.5 py-2 last:border-b-0">
    <!-- No silk → no <img> at all, so the name starts the row (per spec) -->
    <img
      v-if="runner.silk"
      :src="`/images/silks/${runner.silk}`"
      alt=""
      width="18"
      height="18"
      class="size-4.5 shrink-0"
    />
    <span class="flex-1">{{ runner.name }}</span>
    <a
      :href="betUrl(raceId)"
      :aria-label="`Bet on ${runner.name} at odds ${runner.odds}`"
      class="min-w-8 rounded-sm border border-odds-border bg-linear-to-b from-odds-from to-odds-to px-1.5 py-0.5 text-center font-bold text-[#333] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f2f2f]"
    >
      {{ runner.odds }}
    </a>
  </li>
</template>