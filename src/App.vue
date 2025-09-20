<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RaceState } from './store'

import GameControls from './components/GameControls.vue'
import GameHeader from './components/GameHeader.vue'
import HorseGrid from './components/HorseGrid.vue'
import RaceTrack from './components/RaceTrack.vue'
import RoundHistory from './components/RoundHistory.vue'

const store = useStore<RaceState>()

// Computed properties from store
const allHorses = computed(() => store.state.allHorses)
const gameStarted = computed(() => store.state.gameStarted)
const selectedHorses = computed(() => store.state.selectedHorses)
const raceResults = computed(() => store.state.raceResults)
const roundResults = computed(() => store.state.roundResults)
const isRacing = computed(() => store.state.isRacing)
const raceProgress = computed(() => store.state.raceProgress)
const currentRound = computed(() => store.state.currentRound)
</script>

<template>
  <GameHeader />

  <main class="p-4 max-w-7xl mx-auto">
    <GameControls />
    <HorseGrid v-if="!gameStarted" :horses="allHorses" title="All Horses (20 Total)" :columns="5" />
    <HorseGrid
      v-if="gameStarted && selectedHorses.length > 0 && !isRacing && raceResults.length === 0"
      :horses="selectedHorses"
      :title="`Selected Horses for Round ${currentRound}`"
      :columns="5"
    />
    <RaceTrack v-if="isRacing || (raceResults.length > 0 && raceProgress > 0)" />
    <RoundHistory v-if="roundResults.length > 0" />
  </main>
</template>
