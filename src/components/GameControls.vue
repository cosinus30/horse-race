<template>
  <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
    <div class="flex flex-wrap gap-4 items-center justify-between">
      <div v-if="!gameStarted" class="flex gap-4">
        <button
          @click="handleStartGame"
          class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Start New Game
        </button>
      </div>

      <div v-if="gameStarted" class="flex flex-wrap gap-4 items-center">
        <div class="bg-blue-100 px-4 py-2 rounded-lg">
          <span class="font-medium text-blue-800">Round {{ currentRound }} of 6</span>
          <span v-if="currentRoundInfo" class="text-blue-600 ml-2"
            >({{ currentRoundInfo.distance }}m)</span
          >
        </div>

        <button
          v-if="raceResults.length === 0"
          @click="handleSimulateRace"
          :disabled="isRacing"
          class="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-orange-600"
        >
          {{ isRacing ? 'Racing...' : 'Start Race' }}
        </button>

        <button
          v-if="raceResults.length > 0 && currentRound < 6"
          @click="handleNextRound"
          :disabled="isRacing"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600"
        >
          Next Round
        </button>

        <button
          @click="handleResetGame"
          :disabled="isRacing"
          class="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-600"
        >
          Reset Game
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RaceState } from '../store'

const store = useStore<RaceState>()

const gameStarted = computed(() => store.state.gameStarted)
const currentRound = computed(() => store.state.currentRound)
const currentRoundInfo = computed(() => store.getters.currentRoundInfo)
const raceResults = computed(() => store.state.raceResults)
const isRacing = computed(() => store.state.isRacing)

const handleStartGame = () => store.dispatch('startGame')
const handleSimulateRace = () => store.dispatch('simulateRace')
const handleNextRound = () => store.dispatch('nextRound')
const handleResetGame = () => store.dispatch('resetGame')
</script>
