<template>
  <div class="bg-white dark:bg-black-700 rounded-md shadow-sm py-3 px-8 flex w-full items-center gap-3 mb-6">
    <div
      class="flex items-center justify-center gap-2 px-5 py-1 bg-gray-200/75 dark:bg-orange-900/20 rounded-full border">
      <div class="w-8 h-8 flex items-center justify-center">
        <img :src="skill_level_badge" alt="Skill Level Badge" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ skill_level }}</span>
    </div>

    <div
      class="flex items-center justify-center px-2 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/gold_cup.svg" alt="Trophy Icon" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ rank }}</span>
    </div>

    <div
      class="flex items-center justify-center px-2 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/diamond.svg" alt="Diamond Icon" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ formatNumber(points) }}</span>
    </div>

    <div
      class="flex-1 flex items-center gap-3 px-3 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600 min-w-[250px]">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/flash_lime.svg" alt="Lightning Icon" />
      </div>
      <div class="flex-1 relative group">
        <div class="w-full bg-gray-400 dark:bg-gray-600 rounded-full h-2">
          <div class="bg-purple-600 h-2 rounded-full transition-all duration-300"
            :style="{ width: `${progress_percent}%` }" />
        </div>
        <div
          class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {{ current_progress }}/{{ max_progress }}
        </div>
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ progress_percent }}%</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  skill_level: {
    type: String,
    default: 'distinguished'
  },
  rank: {
    type: String,
    default: '130th'
  },
  points: {
    type: Number,
    default: 21036
  },
  current_progress: {
    type: Number,
    default: 100
  },
  max_progress: {
    type: Number,
    default: 500
  }
})

const skill_level_badges = {
  beginner: '/images/deepworkzone/badges/beginner.svg',
  starter: '/images/deepworkzone/badges/starter.svg',
  master: '/images/deepworkzone/badges/master.svg',
  distinguished: '/images/deepworkzone/badges/distinguished.svg',
  proficient: '/images/deepworkzone/badges/proficient.svg',
}

const skill_level_badge = computed(() => {
  return skill_level_badges[props.skill_level?.toLowerCase() as keyof typeof skill_level_badges]
})

const progress_percent = computed(() => {
  return Math.round((props.current_progress / props.max_progress) * 100)
})

function formatNumber(num: number): string {
  return num.toLocaleString()
}

</script>
