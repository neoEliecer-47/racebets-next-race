<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRacesStore } from '@/stores/races'
import type { RaceType } from '@/types/race'

const { activeTypes } = storeToRefs(useRacesStore())

const options: { type: RaceType; label: string }[] = [
  { type: 'G', label: 'Gallop' },
  { type: 'J', label: 'Jumping' },
  { type: 'T', label: 'Trot' },
  { type: 'D', label: 'Dogs' },
]
// Dogs off by default (per spec) — see activeTypes in the store
</script>

<template>
  <fieldset class="flex flex-col gap-2 rounded border border-gray-300 bg-white p-3">
    <legend class="px-1 font-bold">Race types</legend>
    <label
      v-for="option in options"
      :key="option.type"
      class="flex cursor-pointer items-center gap-2"
    >
      <input v-model="activeTypes" type="checkbox" :value="option.type" />
      <!-- Decorative: the label text already names the type -->
      <img
        :src="`/images/race-types/race-type-${option.type}.svg`"
        alt=""
        width="24"
        height="24"
        class="size-6"
      />
      <span>{{ option.label }}</span>
    </label>
  </fieldset>
</template>
