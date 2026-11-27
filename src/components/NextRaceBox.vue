<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRacesStore } from '@/stores/races'
import { useCountdown } from '@/composables/useCountdown'
import { MAX_RUNNERS_SHOWN, RACE_TYPE_LABELS } from '@/constants'
import RunnerRow from './RunnerRow.vue'

const store = useRacesStore()
const { nextRace, loading, error } = storeToRefs(store)

onMounted(() => store.loadRaces())

const { label: countdown } = useCountdown(() => nextRace.value?.post_time)

const formatNumber = (value: number) => value.toLocaleString('en-GB')
</script>

<template>
  <section class="w-[230px] border-3 border-[#2f2f2f] bg-white font-sans text-xs text-[#333]">
    <p v-if="loading" class="px-2.5 py-4 text-center">Loading…</p>
    <p v-else-if="error" class="px-2.5 py-4 text-center">{{ error }}</p>
    <p v-else-if="!nextRace" class="px-2.5 py-4 text-center">No races match the selected filters.</p>

    <template v-else>
      <header class="flex items-center gap-1.5 bg-panel px-2.5 py-2 text-white">
        <img
          :src="`/images/flags/${nextRace.event.country.toLowerCase()}.svg`"
          :alt="nextRace.event.country"
          class="h-[11px] w-4"
        />
        <h3 class="flex-1 text-xs font-bold">{{ nextRace.event.title }}</h3>
        <span class="text-[11px]">{{ countdown }}</span>
      </header>

      <div class="flex items-center justify-between bg-panel-dark px-2.5 py-1.5 text-[11px] text-white">
        <span>
          {{ nextRace.num_runners }} runners | {{ formatNumber(nextRace.distance) }} m |
          {{ formatNumber(nextRace.purse.amount) }} {{ nextRace.purse.currency }}
        </span>
        <img
          :src="`/images/race-types/race-type-${nextRace.race_type}.svg`"
          :alt="RACE_TYPE_LABELS[nextRace.race_type]"
          class="size-5 invert"
        />
      </div>

      <ul>
        <RunnerRow
          v-for="runner in nextRace.runners.slice(0, MAX_RUNNERS_SHOWN)"
          :key="runner.id_runner"
          :runner="runner"
          :race-id="nextRace.id_race"
        />
      </ul>
    </template>
  </section>
</template>