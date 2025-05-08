<template>
  <div class="flex flex-row justify-content-between displays p-3 mb-4 bg-white border border-b bg-[#F9FAFC] rounded-md dark:border-gray-600 dark:border-b-gray-600 dark:bg-black-700">
    <NumberHolder :value="statistics?.retrospectives_count" :loading="isLoading" value-class="midnight"
      :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Total number of Retrospective reports created and active</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Total Retrospective meeting rooms </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="statistics?.conducted_sessions_count" :loading="isLoading" value-class="midnight"
      :percentage="getPrevConducted" :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Total number of Retrospectives being conducted on </br> their scheduled date</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Retrospective conducted as scheduled </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="statistics?.missed_sessions_count" :loading="isLoading" value-class="midnight"
      :percentage="getPrevMissed" :stats-type="'missed'" :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Total number of Retrospectives missed based on </br> their scheduled date</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Missed Retrospective meetings </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="0" :loading="isLoading" value-class="midnight" :style="{ cursor: 'pointer' }"
      :activeView="activeView">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Coming Soon</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Re-scheduled Retrospective </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="0" :loading="isLoading" value-class="midnight" :style="{ cursor: 'pointer' }"
      :activeView="activeView">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Coming Soon</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Meetings with action items </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="getStatsAverageSession" :loading="isLoading" value-class="midnight"
      :style="{ cursor: 'pointer' }" :activeView="activeView" :border-class="'!border-none'">
      <div class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary dark:text-white" v-tippy="{
      content: `<div class='text-center text-sm'>Average running time of the conducted Retrospectives</div>`,
      placement: 'bottom'
    }" />
        <span class="card-desc-xs dark:text-black-400"> Average session duration </span>
      </div>
    </NumberHolder>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
// common components

// relative components
import NumberHolder from './components/NumberHolder.vue'

// store
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

const props = defineProps({
  activeView: {
    type: String,
    required: true,
  },
  statistics: {
    type: Object,
  },
  isLoading: {
    type: Boolean,
  },
})

const previousData = computed<any>(() => retrospectiveStore().previousStatisticNumbers)

const getStatsAverageSession = computed(() => {
  const average = props.statistics?.average_session_duration / 1000;
  const hours = Math.floor(average / 3600);
  const minutes = Math.floor((average % 3600) / 60);
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
})

const getPrevConducted = computed(() => {
  // @ts-ignore
  const conducted = ((props.statistics?.conducted_sessions_count -
    previousData.value?.conducted_sessions_count) /
    previousData.value?.conducted_sessions_count) *
    100;

  return conducted
})

const getPrevMissed = computed(() => {
  // @ts-ignore
  const missed = ((props.statistics?.missed_sessions_count -
    previousData.value?.missed_sessions_count) /
    previousData.value?.missed_sessions_count) *
    100;

  return missed
})

</script>