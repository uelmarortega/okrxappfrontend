<template>
  <div class="flex items-center">
    <div @click="navigateLeft" class="cursor-pointer text-xs text-gray-400 hover:text-gray-800 mr-1"
      v-if="isLeftNavigationVisible">
      <Fa :icon="['fal', 'chevron-circle-left']" />
    </div>
    <div class="grid grid-flow-col auto-cols-auto gap-1 grow">
      <div v-for="trend in trends" :key="trend.okrx_waypoint_id">
        <Trend @click="$emit('selected', trend)" :okrx="okrx" :okrx-waypoint="trend"
          :selectedWaypoint="selectedWaypoint" />
        <OkrxTrend @click="$emit('selected', trend)" :okrx="okrx" :okrx-waypoint="trend"
          :selectedWaypoint="selectedWaypoint" />
      </div>
    </div>
    <div @click="navigateRight" class="cursor-pointer text-xs text-gray-400 hover:text-gray-800 ml-1"
      v-if="isRightNavigationVisible">
      <Fa :icon="['fal', 'chevron-circle-right']" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref, onMounted } from 'vue'
import { isWithinInterval, parseISO, startOfDay } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// relative components
import Trend from './components/Trend.vue'
import OkrxTrend from './components/OkrxTrend.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
  selectedWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrxEntries: {
    type: Array as PropType<OkrxEntry[]>,
    required: true
  }
})

const currentStartingIndex = ref(0)
const trendsPerPage = ref(12)

// computed
const trends = computed(() => {
  const trends = []

  for (var i = 0; i < trendsPerPage.value && i < props.okrxWaypoints.length; i++) {
    trends.push(props.okrxWaypoints[currentStartingIndex.value + i])
  }

  return trends
})
const isLeftNavigationVisible = computed(() => {
  return currentStartingIndex.value > 0
})
const isRightNavigationVisible = computed(() => {
  return currentStartingIndex.value + trendsPerPage.value < props.okrxWaypoints.length
})

// function
function navigateLeft() {
  currentStartingIndex.value--
}
function navigateRight() {
  currentStartingIndex.value++
}

onMounted(() => {
  let current_trend_index = 0
  const current_date = startOfDay(new Date())
  props.okrxWaypoints.find((okrxWaypoint, index) => {
    if (
      isWithinInterval(current_date, {
        start: new Date(okrxWaypoint.date),
        end: parseISO(okrxWaypoint.date_to || '')
      }) ||
      index === 0 && current_date.getTime() < parseISO(okrxWaypoint.date).getTime() ||
      index === props.okrxWaypoints.length - 1 && current_date.getTime() > parseISO(okrxWaypoint.date).getTime()
    ) {
      current_trend_index = index

      if (current_trend_index > trendsPerPage.value - 1) {
        currentStartingIndex.value = current_trend_index - (trendsPerPage.value - 1)
      } else {
        currentStartingIndex.value = 0
      }

      return true
    }
  })
})

defineEmits(['selected'])
</script>
