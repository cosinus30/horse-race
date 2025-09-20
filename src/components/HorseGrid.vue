<template>
  <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
    <h2 class="text-xl font-bold mb-4">{{ title }}</h2>
    <div :class="gridClass">
      <div v-for="horse in horses" :key="horse.id" class="bg-gray-50 rounded-lg p-3 text-center">
        <div
          class="horse-icon mx-auto mb-2"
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
        <p class="font-medium text-sm">{{ horse.name }}</p>
        <p class="text-xs text-gray-600">Condition: {{ horse.condition }}/100</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import horseIcon from '../assets/Horse Icon.svg'
import type { Horse } from '../store'

interface Props {
  horses: Horse[]
  title: string
  columns?: number
}

const props = withDefaults(defineProps<Props>(), {
  columns: 5,
})

const gridClass = computed(() => {
  const colsMap: { [key: number]: string } = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  }

  return `grid ${colsMap[props.columns] || 'grid-cols-5'} md:grid-cols-${props.columns} gap-4`
})
</script>

<style scoped>
.horse-icon {
  width: 48px;
  height: 48px;
  object-fit: contain;
}
</style>
