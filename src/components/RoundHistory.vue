<template>
  <div class="bg-white rounded-lg shadow-lg p-6">
    <h2 class="text-xl font-bold mb-4">Previous Round Results</h2>
    <div class="space-y-4">
      <div
        v-for="(results, roundIndex) in roundResults"
        :key="roundIndex"
        class="border-l-4 border-blue-500 pl-4"
      >
        <h3 class="font-bold mb-2">
          Round {{ roundIndex + 1 }} ({{ rounds[roundIndex].distance }}m)
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          <div
            v-for="(horse, position) in results"
            :key="horse.id"
            class="flex items-center gap-2 p-2 rounded-lg"
            :class="getPositionClass(position)"
          >
            <span class="font-medium w-6 text-center">{{ position + 1 }}</span>
            <div
              class="horse-icon-tiny"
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
            <span class="flex-1 truncate">{{ horse.name }}</span>
            <span class="text-gray-600 text-xs">{{ formatTime((horse as any).raceTime) }}</span>
          </div>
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

const roundResults = computed(() => store.state.roundResults)
const rounds = computed(() => store.state.rounds)

const formatTime = (time: number): string => {
  return `${time.toFixed(2)}s`
}

const getPositionClass = (position: number): string => {
  if (position === 0) return 'bg-yellow-100 border border-yellow-300'
  if (position === 1) return 'bg-gray-100 border border-gray-300'
  if (position === 2) return 'bg-orange-100 border border-orange-300'
  return 'bg-gray-50 border border-gray-200'
}
</script>

<style scoped>
.horse-icon-tiny {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}
</style>
