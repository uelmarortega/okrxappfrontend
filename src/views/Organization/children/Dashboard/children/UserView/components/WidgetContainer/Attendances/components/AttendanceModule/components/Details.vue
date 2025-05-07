<template>
  <div class="border bg-white w-full rounded mb-3 shadow-md dark:bg-black-900 dark:border-gray-600">
    <div class="flex">
      <div class="p-2 flex items-center justify-center">
        <div
          class="p-[10px] w-[60px] h-[60px] bg-[#E6E8FF] dark:bg-black-800 image rounded-full flex items-center justify-center">
          <HuddleIcon class="mx-auto" :class="{ 'primary': !isDark }" v-if="moduleType == Model.Huddle" />
          <OneOnOneIcon class="mx-auto" :class="{ 'primary': !isDark }" v-else-if="moduleType == Model.OneOnOne" />
          <WinWinIcon class="mx-auto" :class="{ 'primary': !isDark }" v-else-if="moduleType == Model.WinWinReport" />
          <RetrospectiveIcon class="mx-auto" :class="{ 'primary': !isDark }"
            v-else-if="moduleType == Model.Retrospective" />
        </div>
      </div>
      <div class="w-full pl-0 p-2">
        <div class="text-gray-700 font-semibold dark:text-white">{{ label }}</div>
        <div class="flex items-center dark:text-white">
          <div class="text-base"><span class="text-midnight font-bold text-[32px]">{{ completed
          }}</span>
            <span class="font-medium ml-1">Completed</span>
          </div>

          <div class="ml-auto font-semibold percentage p-1 rounded" :class="`text-${progression}`">
            {{ attendanceRate }}%
          </div>
        </div>
      </div>
    </div>
    <div class="border-t dark:border-t-gray-600"></div>
    <div class="flex">
      <div class="ml-auto p-2 text-base font-medium text-primary cursor-pointer dark:text-white" @click="view">View all
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

//type
import type { User } from '@/types/User/User'

//store
import { useThemeStore } from '@/stores/theme/theme';

//enums
import Model from '@/enum/modules/Model';

// common components
import HuddleIcon from '@/components/atomic-design/molecules/icons/sidebar/huddle.vue'
import OneOnOneIcon from '@/components/atomic-design/molecules/icons/sidebar/1-on-1.vue'
import WinWinIcon from '@/components/atomic-design/molecules/icons/sidebar/win-win.vue'
import RetrospectiveIcon from '@/components/atomic-design/molecules/icons/sidebar/retrospective.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
  label: {
    type: String,
    required: true
  },
  moduleType: {
    type: String,
    required: true
  },
  statistic: {
    type: Array,
    required: true,
  }
})

const emits = defineEmits(['view'])
const isDark = computed(() => useThemeStore().theme === "dark");

// @ts-ignore
const completed = computed(() => props.statistic[0]?.completed_session_count ?? 0)

const attendanceRate = computed(() => {
  // @ts-ignore
  if (props.statistic[0]?.completed_session_count) {
    // @ts-ignore
    const total = props.statistic[0].session_count;

    let attendanceRate;
    if (Model.WinWinReport == props.moduleType || Model.Retrospective == props.moduleType) {
      // @ts-ignore
      attendanceRate = (props.statistic[0].completed_session_count / total) * 100;
    } else if (Model.Huddle == props.moduleType) {
      // @ts-ignore
      attendanceRate = (props.statistic[0].present_attendance_count / (props.statistic[0].present_attendance_count + props.statistic[0].missed_attendance_count)) * 100
    } else {
      // @ts-ignore
      attendanceRate = (props.statistic[0].present_attendance_count / total) * 100;
    }
    return Math.round((attendanceRate + Number.EPSILON) * 100) / 100;
  }
  return 0;
});


const progression = computed(() => {

  const toleranceFrom = 80;
  const toleranceTo = 50;
  let color = null
  if (attendanceRate.value < toleranceTo) {
    color = 'danger bg-[#ffe7e6]';
  } else if (attendanceRate.value >= toleranceTo && attendanceRate.value < toleranceFrom) {
    color = 'warning bg-[#ffeee2]';
  } else if (attendanceRate.value >= toleranceFrom && attendanceRate.value <= 100) {
    color = 'success bg-[#d9fbea]';
  }

  return color
});

function view() {
  emits("view", true, props.moduleType)
}
</script>