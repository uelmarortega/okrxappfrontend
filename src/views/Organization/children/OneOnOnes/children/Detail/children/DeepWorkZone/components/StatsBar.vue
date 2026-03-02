<template>
  <div class="bg-white dark:bg-black-700 rounded-md shadow-sm py-3 px-8 flex w-full items-center gap-3 mb-6">
    <div
      class="flex items-center justify-center gap-2 px-5 py-1 bg-gray-200/75 dark:bg-orange-900/20 rounded-full border">
      <div class="w-8 h-8 flex items-center justify-center">
        <img :src="title_badge" alt="Skill Level Badge" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ user_stat?.data?.level?.rank ?? 'NA' }}</span>
    </div>

    <!-- <div
      class="flex items-center justify-center px-2 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/gold_cup.svg" alt="Trophy Icon" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ user_stat?.data?.level?.rank ?? 0 }}</span>
    </div> -->

    <div
      class="flex items-center justify-center px-2 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/diamond.svg" alt="Diamond Icon" />
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ user_stat?.data?.level?.points ?? 0 }}</span>
    </div>

    <div
      class="flex-1 flex items-center gap-3 px-3 py-1 bg-gray-200/75 dark:bg-black-700 rounded-full border border-gray-200 dark:border-gray-600 min-w-[250px]">
      <div class="w-8 h-8 flex items-center justify-center">
        <img src="/images/deepworkzone/flash_lime.svg" alt="Lightning Icon" />
      </div>
      <div class="flex-1 relative group">
        <div class="w-full bg-gray-400 dark:bg-gray-600 rounded-full h-2">
          <div class="bg-purple-600 h-2 rounded-full transition-all duration-300"
            :style="{ width: `${user_stat?.data?.level?.progress ?? 0}%` }" />
        </div>
        <div
          class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {{ formatNumber(user_stat?.data?.level?.points ?? 0) }} / {{ formatNumber(user_stat?.data?.level?.max ?? 0) }}
        </div>
      </div>
      <span class="text-base font-medium text-gray-800 dark:text-gray-300">{{ (user_stat?.data?.level?.progress ?? 0).toFixed(2) }}%</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'
import type { DeepWorkZoneUserStat } from '@/types/DeepWorkZone/DeepWorkZone'

const props = defineProps({
  user_stat : {
    type: Object as PropType<DeepWorkZoneUserStat | null>,
    default: null
  }
})

const title_badges: Record<string, string> = {
  beginner: '/images/deepworkzone/badges/beginner.svg',
  starter: '/images/deepworkzone/badges/starter.svg',
  master: '/images/deepworkzone/badges/master.svg',
  distinguished: '/images/deepworkzone/badges/distinguished.svg',
  proficient: '/images/deepworkzone/badges/proficient.svg',
}

const title_badge = computed(() => {
  const rank = props.user_stat?.data?.level?.rank?.toLowerCase() ?? 'starter'
  return title_badges[rank] ?? title_badges['starter']
})

function formatNumber(num: number): string {
  return num.toLocaleString()
}
</script>
