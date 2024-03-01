<template>
  <div class="flex flex-row justify-content-between displays p-3 mb-4 bg-white border border-b bg-[#F9FAFC] rounded-md">
    <NumberHolder :value="statistics?.one_on_ones_count" :loading="isLoading" value-class="midnight"
      :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'>Total number of meeting rooms created and active</div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> Total 1:1 meeting rooms </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="statistics?.conducted_sessions_count" :loading="isLoading" value-class="midnight"
      :percentage="getPrevConducted" :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'>Total number of 1:1s being conducted on </br> their scheduled date</div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> 1:1 conducted as scheduled </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="statistics?.missed_sessions_count" :loading="isLoading" value-class="midnight"
      :percentage="getPrevMissed" :stats-type="'missed'" :style="{ cursor: 'pointer' }" :activeView="activeView">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'>Total number of 1:1s missed based on </br> their scheduled date</div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> Missed 1:1 meetings </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="0" :loading="isLoading" value-class="midnight" :style="{ cursor: 'pointer' }"
      :activeView="activeView">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'></div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> Re-scheduled 1:1 </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="0" :loading="isLoading" value-class="midnight" :style="{ cursor: 'pointer' }"
      :activeView="activeView">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'></div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> Meetings with action items </span>
      </div>
    </NumberHolder>
    <NumberHolder :value="getStatsAverageSession" :loading="isLoading" value-class="midnight"
      :style="{ cursor: 'pointer' }" :activeView="activeView" :border-class="'!border-none'">
      <div slot="label" class="flex items-center justify-end" :style="{ columnGap: '5px' }">
        <Fa :icon="['fal', 'info-circle']" class="text-primary" v-tippy="{
          content: `<div class='text-center text-sm'>Average running time of the conducted 1:1s</div>`,
          placement: 'bottom'
        }" />
        <span class="card-desc-xs"> Average session duration </span>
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
import type { previousDay } from 'date-fns';

// store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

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


const previousData = computed(() => oneOnOneStore().previousStatisticNumbers)

const getStatsAverageSession = computed(() => {
  const hours = Math.floor(
    props.statistics?.average_session_duration / 3600
  );
  const minutes = Math.floor(
    (props.statistics?.average_session_duration % 3600) / 60
  );
  const formattedHrs = String(hours).padStart(2, "0");
  const formattedMins = String(minutes).padStart(2, "0");

  return `${formattedHrs}h ${formattedMins}m`;
})

const getPrevConducted = computed(() => {
  const conducted = ((props.statistics?.conducted_sessions_count -
    previousData.value?.conducted_sessions_count) /
    previousData.value?.conducted_sessions_count) *
    100;

  return conducted
})

const getPrevMissed = computed(() => {
  const missed = ((props.statistics?.missed_sessions_count -
    previousData.value?.missed_sessions_count) /
    previousData.value?.missed_sessions_count) *
    100;

  return missed
})

// const getPrevAverageSession = computed(() => {
//   const average = ((props.statistics?.conducted_sessions_count -
//     previousData.value?.conducted_sessions_count) /
//     previousData.value?.conducted_sessions_count) *
//     100;

//   return conducted
// })

</script>