<template>
  <div>
    <div class="flex items-center mb-4">
      <div class="date-selected text-primary font-medium">
        {{ dateFormatSelected }}
      </div>
      <div class="ml-auto">
        <ButtonGroup v-model="view" :options="dateOptions" size="xs" />
      </div>
    </div>


    <div class="border bg-white w-full rounded mb-2" v-for="(selectedDate, index) in upcomingActivities" :key="index"
      v-if="upcomingActivities.length > 0">
      <div class="flex">
        <div class="w-20 p-2 border-r">
          <div class="text-primary font-medium">{{ formattedDate(selectedDate.formatted_time) }}</div>
          <span class="text-gray-600 text-base" v-tippy="getZonedTimeToUtcString(selectedDate)">
            {{ useDateFormatter().formatDate(getZonedTimeToUtc(selectedDate, selectedDate.start_time), 'h:mm a') }}
          </span>
        </div>
        <div class="w-80 p-2">
          <div class="text-gray-700 mb-1 font-semibold">{{ selectedDate.title }}</div>
          <MembersListView :schedule="selectedDate" />
        </div>
      </div>
    </div>
    <div v-else class="border text-gray-600 p-2 text-base text-center">No Upcoming Activities</div>
  </div>
</template>

<script setup lang="ts">
// npm depdendencies
import { ref, computed, watch, type PropType, onMounted } from 'vue'
import { format, startOfWeek, endOfWeek, startOfMonth } from 'date-fns'

// store
import { scheduleStore } from '@/stores/schedule/schedule'

// libs
import getZonedTimeToUtcString from '@/lib/Schedule/GetZonedTimeToUtcString';
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc';

//type
import type { User } from '@/types/User/User'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'

// relative components
import MembersListView from './members/index.vue'

const props = defineProps({
  isLoading: {
    type: Boolean,
    required: true
  },
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const view = ref('today')
const isLoading = ref(false)
const dateOptions = [
  { label: 'Today', value: 'today' },
  { label: 'This Week', value: 'week' },
  { label: 'This Month', value: 'month' },
]
const emits = defineEmits(['selectedDate'])

const currentDay = computed(() => {
  return format(scheduleStore().currentDate, 'dd, MMMM yyyy')
})
const upcomingActivities = ref([])

const dateFormatSelected = computed(() => {
  if (view.value == 'today') {
    return currentDay.value
  } else if (view.value == 'week') {
    return (
      format(startOfWeek(scheduleStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(scheduleStore().currentDate), 'dd MMMM yyyy')
    )
  } else if (view.value == 'month') {
    return format(startOfMonth(scheduleStore().currentDate), 'MMMM yyyy')
  }
})

const abortController: any = ref(null)


function fetch() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  isLoading.value = true


  const params = {
    eager_loads: ['authScheduleUser'],
    not_paginated: true,
    user_id: props.current_member?.user_id,
    date: view.value === 'today' ? format(scheduleStore().currentDate, 'yyyy-MM-dd') : undefined,
    date_range: view.value === 'month' ? {
      from: format(startOfWeek(scheduleStore().currentMonth), 'yyyy-MM-dd'),
      to: format(endOfWeek(scheduleStore().endOfMonth), 'yyyy-MM-dd'),
    } : view.value === 'week' ? {
      from: format(scheduleStore().startOfWeek, 'yyyy-MM-dd'),
      to: format(scheduleStore().endOfWeek, 'yyyy-MM-dd'),
    } : undefined,
  };

  scheduleStore().get({
    params,
    abort_controller: abortController.value
  }).then((data) => {
    isLoading.value = false;
    upcomingActivities.value = data?.data
  }).catch(error => {
    isLoading.value = false;
    console.error('Error fetching data:', error);
  });

}

function formattedDate(date: any) {
  const data = new Date(date)
  return format(data, 'dd, MMM')
}

onMounted(() => {
  fetch()
});

watch(() => view.value, () => {
  fetch()
  console.log("watch", view.value)
}, { deep: true })
</script>