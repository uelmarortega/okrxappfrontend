<template>
  <div
    class="flex flex-row justify-content-between displays p-3 mb-4 bg-white border  border-b bg-[#F9FAFC] rounded-md dark:border-b-gray-600 dark:bg-black-900 dark:border-gray-600">

    <div class="border-card w-[250px] flex items-center dark:!border-r-gray-600">
      <div class="flex items-center justify-center image rounded-full w-[100px]">
        <img class="w-full h-full rounded" :class="{ 'animate-pulse': badgeSrc == BadgesUser.BadgePlaceHolder }"
          :src="badgeSrc" alt="Badge" />
      </div>
      <div class="w-full p-2">
        <div role="status" class="animate-pulse w-[90%]" v-if="isLoading || !isUserConnected">
          <div class="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[70%] mb-2.5"></div>
          <div class="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[70%] mb-2.5"></div>
        </div>
        <div v-else>
          <div class="text-midnight font-bold text-[16px] capitalize dark:text-white">{{ performance?.badge?.league }}</div>
          <div class="text-gray-600 font-medium mt-1 dark:text-black-400">Level {{ performance?.badge?.level }}</div>
        </div>
      </div>
    </div>

    <div class="border-card w-[250px] flex items-center pl-4 dark:!border-r-gray-600">
      <div>
        <div class="flex items-center">
          <Fa :icon="['fal', 'trophy']" class="text-warning text-[24px] mr-1" />

          <div role="status" class="animate-pulse w-[90%]" v-if="isLoading || !isUserConnected">
            <div class="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[90%]"></div>
          </div>

          <div class="text-midnight font-bold text-[16px] capitalize dark:text-white" v-else>{{ currentOrgRank?.rank }}</div>
        </div>
        <div class="w-full mt-1">
          <div class="text-gray-600 font-medium flex items-center dark:text-black-400">
            <span>Current Rank</span>
            <span v-tippy="{ content: rankingTooltip, placement: 'bottom' }">
              <Fa :icon="['fal', 'info-circle']" class="text-gray-600 ml-1 dark:text-black-400" />
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="border-card w-[250px] flex items-center pl-4 dark:!border-r-gray-600">
      <div>
        <div class="flex items-center">
          <Fa :icon="['fas', 'sparkles']" class="text-primary text-[24px] mr-1" />

          <div role="status" class="animate-pulse w-[90%]" v-if="isLoading || !isUserConnected">
            <div class="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[60%]"></div>
          </div>

          <div class="text-midnight font-bold text-[16px] capitalize dark:text-white" v-else>{{ performance?.stats?.php }}</div>
        </div>
        <div class="w-full mt-1">
          <div class="text-gray-600 font-medium flex items-center dark:text-black-400">
            <span>Power Hour Points</span>
            <span v-tippy="{ content: phpTooltip, placement: 'bottom' }">
              <Fa :icon="['fal', 'info-circle']" class="text-gray-600 ml-1 dark:text-black-400" />
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-[250px] flex items-center pl-3">
      <div class="w-full">
        <div class="h-[27px] flex items-center">
          <div v-if="isLoading || !isUserConnected" class="animate-pulse w-full">
            <div class="h-2.5 rounded-full bg-gray-200 rounded-full dark:bg-gray-700"></div>
          </div>
          <div v-else class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 relative overflow-hidden">
            <div class="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-in-out"
              :style="`width: ${performance?.badge?.percentage}%`"></div>
          </div>
        </div>
        <div class="flex justify-between items-center">
          <div class="text-gray-600 font-medium dark:text-black-400">To next level</div>
          <div v-if="isLoading || !isUserConnected" class="animate-pulse w-[20%]">
            <div class="h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
          </div>
          <div class="text-gray-600 font-medium dark:text-white" v-else>{{ performance?.badge?.percentage }}%</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { differenceInDays, differenceInHours, differenceInMinutes } from "date-fns";

// enums
import BadgesUser from '@/enum/modules/powerhour/BadgesUser'

// types
import type { Performance } from '@/types/PowerHour/Performance'

const props = defineProps({
  performances: {
    type: Object as PropType<Performance>,
    required: true,
  },
  isLoading: {
    type: Boolean
  },
  isUserConnected: {
    type: Boolean
  }
})

const performance = computed(() => props.performances)
//org specific for goteam for now
const currentOrgRank = computed(() => props.performances?.organization)


const badgeSrc = computed(() => {
  const league = performance.value?.badge?.league as keyof typeof BadgesUser;
  return BadgesUser[league] ?? BadgesUser.BadgePlaceHolder; // Default to Starter if league is invalid
});


const phpTooltip = computed(() => {
  let html = `<div class="w-[150px] text-center">
  <div class="text-sm">Points are based on your <div>Power Hour Attendance</div>`

  return html
})


const resetDates = [
  new Date(new Date().getFullYear(), 0, 1),
  new Date(new Date().getFullYear(), 3, 1),
  new Date(new Date().getFullYear(), 6, 1),
  new Date(new Date().getFullYear(), 9, 1),
];

const getNextResetDate = () => {
  const now = new Date();
  return resetDates.find((date) => date > now) || resetDates[0];
};

const nextReset = ref(getNextResetDate());

const daysLeft = computed(() => differenceInDays(nextReset.value, new Date()));
const hoursLeft = computed(() => differenceInHours(nextReset.value, new Date()) % 24);
const minutesLeft = computed(() => differenceInMinutes(nextReset.value, new Date()) % 60);

const rankingTooltip = computed(() => {
  let html = `<div class="w-[175px] py-1 text-center">
  <div class="text-sm text-left">Ranking resets every 90 days: </div>
  <div class="text-sm text-left border-b !border-gray-500 pb-2"> 01 Jan, 01 Apr, 01 July, 01 Oct</div>
  <div class="pt-1 text-sm text-left mt-1">Next Reset will be in:</div>

   <div class="flex justify-center items-center mt-2 gap-1 !w-full">
      <div class="w-full">
        <div class="bg-primary text-white px-4 py-2 rounded text-center">
          <p class="text-lg font-medium">${daysLeft.value}</p>
        </div>
        <p class="text-xs mt-1">days</p>
      </div>
      <div class="w-full">
        <div class="bg-primary text-white px-4 py-2 rounded text-center">
          <p class="text-lg font-medium">${hoursLeft.value}</p>
        </div>
        <p class="text-xs mt-1">hrs</p>
      </div>
      <div class="w-full">
        <div class="bg-primary text-white px-4 py-2 rounded text-center">
          <p class="text-lg font-medium">${minutesLeft.value}</p>
        </div>
        <p class="text-xs mt-1">mns</p>
      </div>
    </div>
  </div>
  `
  return html
})

</script>


<style lang="scss" scoped>
.border-card {
  border-right: 1px solid #d8dbe2;
}

.font-weight-medium {
  font-size: 32px;
}

.card.active {
  border-color: #0fbcf9;
}
</style>
