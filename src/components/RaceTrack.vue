<template>
  <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
    <h2 class="text-xl font-bold mb-4">
      {{ isRacing ? 'Race in Progress' : 'Race Finished' }} - Round {{ currentRound }}
      <span class="text-sm text-gray-600">({{ currentRoundInfo?.distance }}m)</span>
    </h2>

    <div class="mb-6">
      <div class="flex justify-between text-sm text-gray-600 mb-2">
        <span>Start</span>
        <span>{{ Math.round(raceProgress) }}% Complete</span>
        <span>Finish</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="bg-green-500 h-2 rounded-full transition-all duration-100 ease-linear"
          :style="{ width: `${raceProgress}%` }"
        ></div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="race-track bg-green-50 rounded-lg p-4 relative overflow-hidden">
          <div class="space-y-3">
            <div
              v-for="(horse, index) in selectedHorses"
              :key="horse.id"
              class="race-lane relative h-12 bg-white rounded border-2 border-gray-200 flex items-center"
            >
              <div class="absolute left-2 text-xs font-bold text-gray-500 z-10">
                {{ index + 1 }}
              </div>

              <div class="absolute right-0 top-0 bottom-0 w-1 bg-black opacity-20"></div>

              <div
                class="horse-racer absolute transition-all duration-100 ease-linear flex items-center"
                :style="{
                  left: `${Math.max(0, Math.min(95, horse.position || 0))}%`,
                  transform: 'translateX(-50%)',
                }"
              >
                <div
                  class="horse-icon-racing"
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
                <span class="ml-1 text-xs font-medium whitespace-nowrap">{{ horse.name }}</span>
              </div>
            </div>
          </div>

          <div class="absolute inset-0 pointer-events-none">
            <div
              class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-green-600 opacity-30"
            ></div>
            <div
              class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 to-green-400 opacity-30"
            ></div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="bg-gray-50 rounded-lg p-4 h-full">
          <div class="space-y-2">
            <div
              v-for="(horse, index) in sortedHorsesByPosition"
              :key="horse.id"
              class="flex items-center gap-3 p-2 rounded-lg transition-all"
              :class="getPositionClass(index)"
            >
              <div class="text-lg font-bold w-6 text-center">
                {{ index + 1 }}
              </div>

              <div
                class="horse-icon-small flex-shrink-0"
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

              <div class="flex-1 min-w-0">
                <p class="font-medium text-sm truncate">{{ horse.name }}</p>
                <p class="text-xs text-gray-600">
                  Condition: {{ horse.condition }}
                  <span v-if="!isRacing && raceResults.length > 0" class="ml-2">
                    {{
                      formatTime((raceResults.find((r) => r.id === horse.id) as any)?.raceTime || 0)
                    }}
                  </span>
                </p>
              </div>

              <div class="text-xs text-gray-500">{{ Math.round(horse.position || 0) }}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 text-center">
      <p v-if="isRacing" class="text-lg font-medium text-orange-600 animate-pulse">
        Racing in progress...
      </p>
      <div v-else-if="currentRound < 6" class="space-y-2">
        <p class="text-lg font-medium text-green-600">Race completed!</p>
        <p class="text-sm text-blue-600 animate-pulse">
          Advancing to Round {{ currentRound + 1 }} in a moment...
        </p>
      </div>
      <p v-else class="text-lg font-medium text-green-600">Championship completed!</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import horseIcon from '../assets/Horse Icon.svg'
import type { RaceState } from '../store'

const store = useStore<RaceState>()

const selectedHorses = computed(() => store.state.selectedHorses)
const currentRound = computed(() => store.state.currentRound)
const currentRoundInfo = computed(() => store.getters.currentRoundInfo)
const isRacing = computed(() => store.state.isRacing)
const raceProgress = computed(() => store.state.raceProgress)
const raceResults = computed(() => store.state.raceResults)

const sortedHorsesByPosition = computed(() => {
  return [...selectedHorses.value].sort((a, b) => {
    const positionA = a.position || 0
    const positionB = b.position || 0
    return positionB - positionA
  })
})

const getPositionClass = (index: number): string => {
  if (index === 0) return 'bg-yellow-100 border-2 border-yellow-300'
  if (index === 1) return 'bg-gray-100 border-2 border-gray-300'
  if (index === 2) return 'bg-orange-100 border-2 border-orange-300'
  return 'bg-white border border-gray-200'
}

const formatTime = (time: number): string => {
  return `${time.toFixed(2)}s`
}
</script>

<style scoped>
.horse-icon-racing {
  width: 28px;
  height: 28px;
  object-fit: contain;
  flex-shrink: 0;
  animation: gallop 0.3s infinite alternate;
}

.horse-icon-small {
  width: 24px;
  height: 24px;
  object-fit: contain;
  flex-shrink: 0;
}

@keyframes gallop {
  0% {
    transform: translateY(0px) scaleY(1);
  }
  100% {
    transform: translateY(-2px) scaleY(1.05);
  }
}

.race-track {
  background-image: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 40px,
    rgba(0, 0, 0, 0.05) 40px,
    rgba(0, 0, 0, 0.05) 42px
  );
}

.race-lane {
  position: relative;
  background: linear-gradient(90deg, #f9fafb 0%, #f3f4f6 50%, #f9fafb 100%);
}

.race-lane::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 10px;
  right: 10px;
  height: 1px;
  background: repeating-linear-gradient(
    90deg,
    #d1d5db 0px,
    #d1d5db 10px,
    transparent 10px,
    transparent 20px
  );
  transform: translateY(-50%);
  opacity: 0.5;
}

.horse-racer {
  z-index: 10;
  filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}
</style>
