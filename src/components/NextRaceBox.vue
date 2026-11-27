<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRacesStore } from '@/stores/races'
import { useCountdown } from '@/composables/useCountdown'
import { MAX_RUNNERS_SHOWN, RACE_TYPE_LABELS } from '@/constants'
import RunnerRow from './RunnerRow.vue'

const store = useRacesStore()
// storeToRefs keeps destructured state reactive
const { nextRace, loading, error } = storeToRefs(store)

// Load the JSON on widget initialisation (per spec)
onMounted(() => store.loadRaces())

const { label: countdown } = useCountdown(() => nextRace.value?.post_time)

// Screen-reader message: announces race changes, without the ticking countdown
const announcement = computed(() => {
  if (loading.value) return 'Loading next race'
  if (error.value) return error.value
  if (!nextRace.value) return 'No races match the selected filters'
  return `Next race: ${nextRace.value.event.title}`
})

const formatNumber = (value: number) => value.toLocaleString('en-GB')
const countryName = (code: string) =>
  new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code
// post_time is in seconds; Date expects milliseconds
const toIsoDate = (postTime: number) => new Date(postTime * 1000).toISOString()

// Hide the flag if there's no image for that country (e.g. updated data with a new country)
// Hide the flag if there's no image for that country (e.g. updated data with a new country)
function hideImage(event: Event) {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}
</script>

<template>
  <section
    aria-label="Next race"
    class="flex min-h-47.5 w-57.5 flex-col border-3 border-[#2f2f2f] bg-white font-sans text-xs text-[#333]"
  >
    <p class="sr-only flex items-center justify-center" aria-live="polite">{{ announcement }}</p>

    <p v-if="loading" class="m-auto px-2.5 text-center">Loading…</p>
    <p v-else-if="error" class="m-auto px-2.5 text-center">{{ error }}</p>
    <p v-else-if="!nextRace" class="m-auto px-2.5 text-center">
      No races match the selected filters.
    </p>

    <template v-else>
      <header class="flex items-center gap-1.5 bg-panel px-2.5 py-2 text-white">
        <img
          :src="`/images/flags/${nextRace.event.country.toLowerCase()}.svg`"
          :alt="countryName(nextRace.event.country)"
          width="16"
          height="11"
          class="h-2.75 w-4"
          @error="hideImage"
        />
        <h3 class="flex-1 text-xs font-bold">{{ nextRace.event.title }}</h3>
        <time :datetime="toIsoDate(nextRace.post_time)" class="text-[11px]">{{ countdown }}</time>
      </header>

      <div
        class="flex items-center justify-between bg-panel-dark px-2.5 py-1.5 text-[11px] text-white"
      >
        <span>
          {{ nextRace.num_runners }} runners | {{ formatNumber(nextRace.distance) }} m |
          {{ formatNumber(nextRace.purse.amount) }} {{ nextRace.purse.currency }}
        </span>
        <img
          :src="`/images/race-types/race-type-${nextRace.race_type}.svg`"
          :alt="RACE_TYPE_LABELS[nextRace.race_type]"
          width="20"
          height="20"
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
