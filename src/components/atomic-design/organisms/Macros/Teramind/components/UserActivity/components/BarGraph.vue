<template>
  <PerfectScrollbar ref="perfectScrollbar"
    :class="actionableType == Model.OneOnOne ? 'max-w-[300px]' : 'max-w-[1200px]'">
    <div class="chart-container w-full max-h-[200px] flex m-0 p-0">
      <div class="chart min-w-[1500px] h-[110px] bg-white p-1 dark:bg-black-800">
        <div class="time-labels bg-white">
          <!-- Time labels in AM/PM format -->
          <div v-for="(hour, index) in hours" :key="index" class="time-label dark:text-black-400"
            :style="{ left: `${index * (100 / (24 - firstActiveHour))}%` }">
            <span class="text-xs">{{ formatHour(hour) }}</span>
            <span class="v-line" :style="{ left: `${index * (100 / (24 - firstActiveHour))}%` }"></span>
          </div>
        </div>

        <div class="activity-bar">
          <div v-for="(entry, index) in item.bars.activityBar.entries" :key="index" class="activity" :style="{
      left: getStartX(entry.s),
      width: getDurationWidth(entry.s, entry.e),
      backgroundColor: entry.c
    }" v-tippy="{ content: tooltipContent(entry), placement: 'left', hideOnClick: false }">
          </div>
        </div>
      </div>
    </div>
  </PerfectScrollbar>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// enums
import Model from '@/enum/modules/Model';

// types
import type { PropType } from 'vue'
import type { UserActivity } from '@/types/Teramind/UserActivity'

const props = defineProps({
  activities: {
    type: Object,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  item: {
    type: Object as PropType<UserActivity>,
    required: true
  },
  activityType: {
    type: String,
    required: true
  }
})

const hours = ref<number[]>([])
const perfectScrollbar = ref<InstanceType<typeof PerfectScrollbar> | null>(null)
let firstActiveHour = 0;

onMounted(async () => {
  // Find the first active hour from the activities
  // @ts-ignore
  firstActiveHour = Math.floor(Math.min(...props.item.bars.activityBar.entries.map(entry => entry.s)) / 3600);

  // Generate hours from the first active hour to 23
  for (let hour = firstActiveHour; hour < 24; hour++) {
    hours.value.push(hour);
  }
})


function formatBlocks(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}


function tooltipContent(entry: any) {
  const startFormatted = formatBlocks(entry.s);
  const endFormatted = formatBlocks(entry.e);

  let html = `<div class="flex items-center justify-between"><div class="mr-auto"><div class="font-semibold text-base uppercase mb-2">
  ${props.activityType == 'Average' ? 'Average' : 'Daily'} Activity</div>
  <div class="text-base">Block start: ${startFormatted}</div>
    <div class="text-base">Block end: ${endFormatted}</div>
    <div class="mt-2 text-sm">Activity: <span class="text-md">${entry.v}%</span></div></div> 
    <div class="ml-2 !h-[100px] w-[8px] rounded-md" style="background-color:${entry.c}"></div>
  `
  return html
}

function getStartX(start: number): string {
  const startHour = Math.floor(start / 3600);
  const hourOffset = startHour - firstActiveHour;
  const minuteOffset = (start % 3600) / 3600;
  return ((hourOffset + minuteOffset) * (100 / (24 - firstActiveHour))) + '%';
}

function getDurationWidth(start: number, end: number): string {
  return (((end - start) / 3600) * (100 / (24 - firstActiveHour))) + '%';
}

function formatHour(hour: number): string {
  const period = hour >= 12 ? 'PM' : 'AM';
  const formattedHour = hour % 12 || 12;
  return `${formattedHour} ${period}`;
}

</script>


<style scoped>
.time-labels {
  position: relative;
  margin-top: 20px;
  font-weight: 400;
  font-size: 13px;
  color: #787E95;
  width: 100%;
}

.time-label {
  position: absolute;
  top: -25px;
  white-space: nowrap;
}

.v-line {
  position: absolute;
  top: 20px;
  border-left: 1px solid #ebedf2;
  height: 70px;
  z-index: 1;
}

.activity-bar {
  position: relative;
  height: 65px;
  border: 1px solid #D8DBE2;
  background-color: #F9FAFC;
  width: 100%;
}

.activity {
  position: absolute;
  height: 100%;
}

.activity:hover {
  opacity: 0.8;
  /* Optional: Adds hover effect */
}
</style>
