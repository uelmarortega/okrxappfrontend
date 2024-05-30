<template>
  <div>
    <div class="flex items-center mb-4">
      <div class="date-selected text-primary font-medium">
        {{ dateFormatSelected }}
      </div>
      <div class="ml-auto">
        <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
      </div>
    </div>

    <div class="p-3" v-if="isLoading">
      <LoaderPlaceholder />
    </div>
    <div v-else>
      <div v-if="upcomingActivities.length > 0">
        <div class="border bg-white w-full rounded mb-2" v-for="(selectedDate, index) in visibleItems" :key="index">
          <div class="flex">
            <div class="w-[25%] p-2 border-r">
              <div class="text-primary font-medium">{{ formattedDateFrequency(selectedDate) }}</div>
              <div class="text-sm">
                <div v-if="selectedDate?.is_recurring">
                  {{ GetFrequencyString(selectedDate) }}
                </div>
                <div v-else>
                  <span>Once on {{ formattedNoRecurring(selectedDate) }}</span>
                </div>
              </div>

              <span class="text-gray-600 text-base" v-tippy="getZonedTimeToUtcString(selectedDate)">
                {{ useDateFormatter().formatDate(getZonedTimeToUtc(selectedDate, selectedDate.start_time), 'h:mm a') }}
              </span>
            </div>
            <div class="w-[75%] p-2">
              <RouterLink :to="getLink(selectedDate)" target="_blank">
                <div class="text-gray-700 mb-1 font-semibold hover:text-primary">{{ selectedDate.title }}</div>
              </RouterLink>
              <!-- @vue-ignore -->
              <MembersListView :schedule="selectedDate" :view="view" />
            </div>
          </div>
        </div>

        <div class="text-center">
          <button v-if="remainingItems.length" @click="loadMore"
            class="transparent text-base text-primary text-center">View
            more</button>
        </div>


        <div class="text-left mt-2">
          <RouterLink :to="{ name: 'calendar' }" class="whitespace-nowrap text-primary py-1 text-base font-medium"
            target="_blank">
            <Fa class="mr-1" :icon="['fal', 'arrow-right']" /> Open Calendar
          </RouterLink>
        </div>

      </div>
      <div v-else class="border text-gray-600 p-2 text-base text-center">{{ noActivities }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm depdendencies
import { ref, computed, watch, type PropType, onMounted, type Ref } from 'vue'
import { format, startOfWeek, endOfWeek, startOfMonth, addDays, startOfDay, endOfDay, parseISO } from 'date-fns'

// store
import { scheduleStore } from '@/stores/schedule/schedule'

// libs
import getZonedTimeToUtcString from '@/lib/Schedule/GetZonedTimeToUtcString';
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc';
import GetFrequencyString from '@/lib/Schedule/GetFrequencyString'

// types
import type { User } from '@/types/User/User'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import useModule from '@/composables/utils/useModule';

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import MembersListView from './members/index.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

interface SelectedDate {
  formatted_time: string;
  scheduleable_type: string;
  start_time: string;
  title: string;
  is_recurring: boolean,
  scheduleable_id: number,
}

const view = ref('today')
const isLoading = ref(false)
const dateOptions = [
  { label: 'Today', value: 'today' },
  { label: 'This Week', value: 'week' },
  { label: 'This Month', value: 'month' },
]

const visibleItems = ref<any[]>([])
const loadMoreCount = ref(3)

const currentDay = computed(() => {
  return format(scheduleStore().currentDate, 'dd, MMMM yyyy')
})

const upcomingActivities: Ref<SelectedDate[]> = ref([])

const remainingItems = computed(() => {
  return upcomingActivities.value.slice(visibleItems.value.length)
})

const noActivities = computed(() => {
  if (view.value == 'today') {
    return 'No activities today'
  } else if (view.value == 'week') {
    return 'No upcoming activities this week'
  } else if (view.value == 'month') {
    return 'No upcoming activities this month'
  } else {
    return 'No Activities'
  }
})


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
  return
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
      from: format(startOfDay(scheduleStore().currentMonth), 'yyyy-MM-dd'),
      to: format(endOfDay(scheduleStore().endOfMonth), 'yyyy-MM-dd'),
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

    // Sort the upcoming activities by start_time in ascending order
    upcomingActivities.value.sort((a, b) => {


      const dateA = new Date(formattedDateFrequency(a)).getTime();
      const dateB = new Date(formattedDateFrequency(b)).getTime();

      if (dateA !== dateB) {
        return dateA - dateB;
      }

      const timeA = getZonedTimeToUtc(a, a.start_time).getTime();
      const timeB = getZonedTimeToUtc(b, b.start_time).getTime();

      return timeA - timeB;
    });
  }).catch(error => {
    isLoading.value = false;
    console.log(error)
  });
}

function formattedNoRecurring(date: any) {
  return useDateFormatter().formatDate(date?.start_date || '')
}

function formattedDateFrequency(date: any) {
  let daysArray = [];
  if (date.frequency_days) {
    daysArray = Array.isArray(date.frequency_days) ? date.frequency_days : JSON.parse(date.frequency_days);

    if (daysArray.length > 0) {
      daysArray.sort((a: any, b: any) => a.day_of_week.localeCompare(b.day_of_week));
      const dayOfWeek = daysArray[0].day_of_week;
      const dayOffsets: any = {
        'day-1': 0, // Monday
        'day-2': 1, // Tuesday
        'day-3': 2, // Wednesday
        'day-4': 3, // Thursday
        'day-5': 4, // Friday
        'day-6': 5, // Saturday
        'day-7': 6  // Sunday
      };

      const offset = dayOffsets[dayOfWeek];
      const specificDate = addDays(scheduleStore().startOfWeek, offset);

      if (view.value == 'today') {
        return format(scheduleStore().currentDate, 'dd, MMMM');
      } else {
        return format(specificDate, 'dd, MMM');
      }
    }
  }

  // Default return if no frequency_days or if it's empty
  return format(date?.start_date instanceof Date ? date?.start_date : parseISO(date?.start_date), 'dd, MMM');
}

function loadMore() {
  const currentLength = visibleItems.value.length
  const newItems = upcomingActivities.value.slice(currentLength, currentLength + loadMoreCount.value)
  visibleItems.value = [...visibleItems.value, ...newItems]
}

function getLink(date: any) {
  return useModule().getModuleLink(date.scheduleable_id, date.scheduleable_type)
}


onMounted(() => {
  fetch()

  visibleItems.value = upcomingActivities.value.slice(0, loadMoreCount.value);
});

watch(() => view.value, () => {
  fetch()
}, { deep: true })

watch(() => upcomingActivities.value, (newItems) => {
  visibleItems.value = newItems.slice(0, loadMoreCount.value);
});
</script>