<template>
  <div class="border bg-white w-full rounded mb-3 shadow-md cursor-pointer dark:border-gray-600 dark:bg-black-900">
    <div class="flex"
      v-tippy="`${(subInfo == 'worked' || subInfo == 'idle') && dataTypePopover !== '--' ? dataTypePopover : ''}`">
      <div class="p-2 flex items-center justify-center">
        <div class="p-[10px] w-[60px] h-[60px] bg-[#E6E8FF] image rounded-full flex items-center justify-center dark:bg-black-800/50">
          <HoursIcon class="primary mx-auto" v-if="subInfo === 'worked'" />
          <IdleIcon class="primary mx-auto" v-if="subInfo === 'idle'" />
          <UserActivityIcon class="primary mx-auto" v-if="subInfo === 'activity'" />
        </div>
      </div>
      <div class="w-full pl-0 p-2">
        <div class="text-gray-700 font-semibold dark:text-black-400">{{ label }}</div>
        <div class="flex items-center">
          <div class="text-base">

            <span class="text-midnight font-bold text-[32px]"
              :class="subInfo === 'activity' ? `text-${progression}` : 'dark:text-white'" v-if="!isLoading">
              {{ dataType }}
            </span>
            <div v-else class="inline-block mt-[0.7rem]">
              <!-- size .7 and size 9 purposely to make the size in sync with numbers span -->
              <Spinner color="purple" class="inline-block" size="9" />
            </div>
            <span class="font-medium ml-1 dark:text-black-400">{{ subInfo }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
import { Spinner } from 'flowbite-vue'


// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import HoursIcon from '@/components/atomic-design/atoms/icons/teramind/hours-worked.vue'
import IdleIcon from '@/components/atomic-design/atoms/icons/teramind/idle-time.vue'
import UserActivityIcon from '@/components/atomic-design/atoms/icons/teramind/user-activity.vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  subInfo: {
    type: String,
    required: true
  },
  activities: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean
  }
})

const activityRate = computed(() => props.activities.activity)
const activityRatePercentage = computed(() => {
  if (props.activities.activity) {
    return `${props.activities.activity.toFixed(1)}%`
  } else {
    return `${0}%`
  }
}
)
const idledTime = computed(() => useDateFormatter().convertSecondsToHours(props.activities.idle))
const hoursWorked = computed(() => useDateFormatter().convertSecondsToHours(props.activities.time_worked))

const hoursWorkedWithMin = computed(() => useDateFormatter().convertSecondsToHoursWithMinutesOnly(props.activities.time_worked))
const idledTimeWithMin = computed(() => useDateFormatter().convertSecondsToHoursWithMinutesOnly(props.activities.idle))

const progression = computed(() => {

  // we based this color code strictly from teramind color guide:: 

  const toleranceFrom = 70;
  const toleranceTo = 10;
  let color = null
  if (activityRate.value <= toleranceTo) {
    color = 'danger';
  } else if (activityRate.value > toleranceTo && activityRate.value < toleranceFrom) {
    color = 'warning';
  } else if (activityRate.value >= toleranceFrom && activityRate.value <= 100) {
    color = 'success';
  }
  return color
});

const dataType = computed(() => {
  if (props.subInfo === 'worked') {
    return hoursWorked.value
  } else if (props.subInfo === 'idle') {
    return idledTime.value
  } else if (props.subInfo === 'activity') {
    return activityRatePercentage.value
  }
  return
})

const dataTypePopover = computed(() => {
  if (props.subInfo === 'worked') {
    return hoursWorkedWithMin.value
  } else if (props.subInfo === 'idle') {
    return idledTimeWithMin.value
  }
  return
})

</script>