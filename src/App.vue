<script setup lang="ts">
import NextRaceBox from './components/NextRaceBox.vue';
import RaceTypeFilter from './components/RaceTypeFilter.vue';

</script>

<template>
  <main class="flex items-center justify-center gap-10 p-6">
    <RaceTypeFilter />
    <NextRaceBox />
  </main>
</template>

<style scoped></style>
