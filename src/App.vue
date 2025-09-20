<script setup lang="ts">
import GameControls from './components/GameControls.vue'
import GameHeader from './components/GameHeader.vue'
import HorseGrid from './components/HorseGrid.vue'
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
    <GameControls />
    <HorseGrid v-if="!gameStarted" :horses="allHorses" title="All Horses (20 Total)" :columns="5" />
    <HorseGrid
      v-if="gameStarted && selectedHorses.length > 0 && !isRacing && raceResults.length === 0"
      :horses="selectedHorses"
      :title="`Selected Horses for Round ${currentRound}`"
      :columns="5"
    />
    <RaceTrack v-if="isRacing || (raceResults.length > 0 && raceProgress > 0)" />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
