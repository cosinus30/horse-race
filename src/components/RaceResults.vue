<template>
  <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
    <h2 class="text-xl font-bold mb-4">Race Results - Round {{ currentRound }}</h2>
    <div class="space-y-3">
      <div
        v-for="(horse, index) in raceResults"
        :key="horse.id"
        class="flex items-center gap-4 p-3 rounded-lg"
        :class="getPositionClass(index)"
      >
        <div class="text-2xl font-bold w-8">{{ index + 1 }}</div>
        <div
          class="horse-icon-small"
          :style="{
            backgroundColor: horse.color,
            maskImage: `url(${horseIcon})`,
            WebkitMaskImage: `url(${horseIcon})`,
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
          }"
        ></div>
        <div class="flex-1">
          <p class="font-medium">{{ horse.name }}</p>
          <p class="text-sm text-gray-600">Condition: {{ horse.condition }}/100</p>
        </div>
        <div class="text-right">
          <p class="font-bold">{{ formatTime((horse as any).raceTime) }}</p>
          <p class="text-xs text-gray-600">{{ currentRoundInfo?.distance }}m</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import horseIcon from '../assets/Horse Icon.svg'
import type { RaceState } from '../store'

const store = useStore<RaceState>()

const raceResults = computed(() => store.state.raceResults)
const currentRound = computed(() => store.state.currentRound)
const currentRoundInfo = computed(() => store.getters.currentRoundInfo)

const getPositionClass = (index: number): string => {
  if (index === 0) return 'bg-yellow-100 border-2 border-yellow-300'
  if (index === 1) return 'bg-gray-100 border-2 border-gray-300'
  if (index === 2) return 'bg-orange-100 border-2 border-orange-300'
  return 'bg-gray-50'
}

const formatTime = (time: number): string => {
  return `${time.toFixed(2)}s`
}
</script>

<style scoped>
.horse-icon-small {
  width: 32px;
  height: 32px;
  object-fit: contain;
  flex-shrink: 0;
}
</style>
