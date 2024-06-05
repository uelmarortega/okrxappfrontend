<template>
  <div>
    <div class="flex items-center mb-4">
      <div class="date-selected text-primary font-medium hidden lg:inline xl:hidden 2xl:inline">
        {{ dateFormatSelected }}
      </div>

      <Popper trigger="click-to-open">
        <template #trigger>
          <Button class="rounded-md py-[0.4rem] hidden lg:hidden xl:inline 2xl:hidden" color="light" size="xs"
            v-tippy="'View Calendar'">
            <span class="cursor-pointer text-[12px]">
              <Fa :icon="['fal', 'calendar-lines-pen']" class="fa-lg cursor-pointer" />
            </span>
          </Button>
        </template>
        <template #default="{ }">
          <CalendarPreview :view="view" />
        </template>
      </Popper>
      <div class="ml-auto">
        <ButtonGroup v-model="view" :options="dateOptions" size="sm" />
      </div>
    </div>

    <div class="p-3" v-if="isLoading">
      <LoaderPlaceholder />
    </div>
    <div v-else>
      <div v-if="upcomingActivities.length > 0">
        <div class="border bg-white w-full rounded mb-2 hover:shadow-md cursor-pointer"
          v-for="(selectedDate, index) in visibleItems" :key="index">
          <!-- @vue-ignore -->
          <Popover :referenceProps="{ class: 'grow flex-col flex' }" :schedule="selectedDate"
            :date="formattedDateFrequency(selectedDate, 'status')">
            <div class="flex">
              <div class="w-[25%] p-2 border-r">
                <div class="text-primary font-medium flex items-center">{{ formattedDateFrequency(selectedDate,
          'format') }}
                  <div class="ml-auto">
                    <!-- @vue-ignore -->
                    <IconStatus :sessionableId="selectedDate.scheduleable_id"
                      :sessionableType="selectedDate.scheduleable_type"
                      :date="formattedDateFrequency(selectedDate, 'status')" :sessionName="sessionName(selectedDate)"
                      :isNotRecurring="!selectedDate.is_recurring"
                      :isOneSessionPerDay="isOneSessionPerDay(selectedDate)" />
                  </div>
                </div>
                <span class="text-gray-600 text-base" v-tippy="getZonedTimeToUtcString(selectedDate)">
                  {{ useDateFormatter().formatDate(getZonedTimeToUtc(selectedDate, selectedDate.start_time), 'h:mm a')
                  }}
                </span>
              </div>
              <div class="w-[75%] p-2">
                <div class="text-gray-700 font-semibold">{{ selectedDate.title }}</div>

                <div class="hidden lg:inline xl:hidden 2xl:inline">
                  <div class="flex items-center">
                    <span class="text-xs font-medium px-1 rounded-sm mr-2 color-palette"
                      :class="moduleTypePalette(selectedDate.scheduleable_type)">{{
          moduleTypeText(selectedDate.scheduleable_type) }}
                    </span>
                    <!-- @vue-ignore -->
                    <MembersListView :schedule="selectedDate" :view="view" />
                  </div>
                </div>

                <div class="hidden lg:hidden xl:inline 2xl:hidden">
                  <span class="text-xs font-medium px-1 rounded-sm mr-2 color-palette"
                    :class="moduleTypePalette(selectedDate.scheduleable_type)">{{
          moduleTypeText(selectedDate.scheduleable_type) }}
                  </span>
                  <!-- @vue-ignore -->
                  <MembersListView :schedule="selectedDate" :view="view" class="mt-2" />
                </div>

              </div>
            </div>
          </Popover>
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
import { format, endOfWeek, addDays, startOfDay, endOfDay, parseISO, getDay, startOfWeek } from 'date-fns'
import { Button } from 'flowbite-vue'

// store
import { scheduleStore } from '@/stores/schedule/schedule'

// libs
import getZonedTimeToUtcString from '@/lib/Schedule/GetZonedTimeToUtcString';
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc';

// types
import type { User } from '@/types/User/User'

// enums
import Model from '@/enum/modules/Model';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Popper from '@/components/atomic-design/atoms/Popper.vue'

// relative components
import MembersListView from './members/index.vue'
import Popover from '@/views/Organization/children/Calendar/components/CalendarDay/components/CalendarItems/components/CalendarItem/components/Popover/index.vue'
import CalendarPreview from './components/CalendarPreview.vue';
import IconStatus from './components/IconStatus.vue'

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
const loadMoreCount = ref(5)

const currentDay = computed(() => {
  return format(scheduleStore().currentDate, 'dd, MMMM yyyy')
})

const upcomingActivities: Ref<SelectedDate[]> = ref([])

const remainingItems = computed(() => {
  return upcomingActivities.value.slice(visibleItems.value.length)
})

const noActivities = computed(() => {
  if (view.value == 'today') {
    return 'No upcoming activities today'
  } else if (view.value == 'week') {
    return 'No upcoming activities this week'
  } else if (view.value == 'month') {
    return 'No upcoming activities this month'
  } else {
    return 'No Upcoming Activities'
  }
})

const dateFormatSelected = computed(() => {
  if (view.value == 'today') {
    return currentDay.value
  } else if (view.value == 'week') {
    return (
      format(scheduleStore().currentDate, 'dd MMMM') +
      ' - ' +
      format(endOfWeek(scheduleStore().currentDate), 'dd MMMM yyyy')
    )
  } else if (view.value == 'month') {
    return (
      format(scheduleStore().currentDate, 'dd MMMM') +
      ' - ' +
      format(endOfDay(scheduleStore().endOfMonth), 'dd MMMM yyyy')
    )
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
    user_id: props.current_member?.user_id,
    // not_paginated: true,
    date: view.value === 'today' ? format(scheduleStore().currentDate, 'yyyy-MM-dd') : undefined,
    date_range: view.value === 'month' ? {
      from: format(startOfDay(scheduleStore().currentDate), 'yyyy-MM-dd'),
      to: format(endOfDay(scheduleStore().endOfMonth), 'yyyy-MM-dd'),
    } : view.value === 'week' ? {
      from: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
      to: format(scheduleStore().endOfWeek, 'yyyy-MM-dd'),
    } : undefined
  };

  scheduleStore().get({
    params,
    abort_controller: abortController.value
  }).then((data) => {
    isLoading.value = false;
    upcomingActivities.value = data?.data

    // Sort the upcoming activities by start_time in ascending order
    upcomingActivities.value.sort((a, b) => {


      const dateA = new Date(formattedDateFrequency(a, 'format')).getTime();
      const dateB = new Date(formattedDateFrequency(b, 'format')).getTime();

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

function sessionName(date: any) {
  switch (date.scheduleable_type) {
    case Model.Huddle:
      return 'Huddle'
    case Model.OneOnOne:
      return '1on1'
    case Model.WinWinReport:
      return 'WIN:WIN Report'
    case Model.Retrospective:
      return 'Retrospective'
    case Model.ReportOut:
      return 'Report Out'
  }
  return
}

function isOneSessionPerDay(date: any) {
  return date.scheduleable_type == Model.OneOnOne
}

function formattedDateFrequency(date: any, useFor: string) {
  let daysArray = [];
  if (date.frequency_days) {
    daysArray = Array.isArray(date.frequency_days) ? date.frequency_days : JSON.parse(date.frequency_days);

    if (daysArray.length > 0) {
      // Sort daysArray by day_of_week
      daysArray.sort((a: any, b: any) => a.day_of_week.localeCompare(b.day_of_week));

      const dayOffsets: any = {
        'day-1': 0, // Monday
        'day-2': 1, // Tuesday
        'day-3': 2, // Wednesday
        'day-4': 3, // Thursday
        'day-5': 4, // Friday
        'day-6': 5, // Saturday
        'day-7': 6  // Sunday
      };

      const currentDate = scheduleStore().currentDate;
      const currentDayOfWeek = getDay(currentDate);

      let nextFrequencyDay = null;

      // Find the next available day in the current week
      for (let day of daysArray) {
        const offset = dayOffsets[day.day_of_week];
        if (offset >= currentDayOfWeek) {
          nextFrequencyDay = offset;
          break;
        }
      }

      // If no day is available in the current week, use the first day of the next week
      if (nextFrequencyDay === null) {
        nextFrequencyDay = dayOffsets[daysArray[0].day_of_week] + 7;
      }

      const specificDate = addDays(startOfWeek(currentDate), nextFrequencyDay);

      if (useFor === 'format') {
        if (view.value === 'today') {
          return format(currentDate, 'dd, MMM');
        } else {
          return format(specificDate, 'dd, MMM');
        }
      } else {
        return specificDate;
      }
    }
  }
  // Default return if no frequency_days or if it's empty
  const startDate = date?.start_date instanceof Date ? date.start_date : parseISO(date.start_date);
  const [hours, minutes, seconds] = date.start_time.split(':').map(Number);

  format(startDate.setHours(hours, minutes, seconds), 'dd, MMM');

  if (useFor == 'format') {
    return format(startDate, 'dd, MMM')
  } else {
    return startDate;
  }
}

function loadMore() {
  const currentLength = visibleItems.value.length
  const newItems = upcomingActivities.value.slice(currentLength, currentLength + loadMoreCount.value)
  visibleItems.value = [...visibleItems.value, ...newItems]
}

function moduleTypeText(type: string) {
  if (Model.Huddle === type) {
    return 'Huddle'
  } else if (Model.OneOnOne === type) {
    return '1:1'
  } else if (Model.WinWinReport === type) {
    return 'WIN:WIN'
  } else if (Model.Retrospective === type) {
    return 'Retrospective'
  } else if (Model.ReportOut === type) {
    return 'Report out'
  }
}

function moduleTypePalette(type: string) {
  if (Model.Huddle === type) {
    return 'huddle'
  } else if (Model.OneOnOne === type) {
    return 'one_on_one'
  } else if (Model.WinWinReport === type) {
    return 'win_win_report'
  } else if (Model.Retrospective === type) {
    return 'retrospective'
  } else if (Model.ReportOut === type) {
    return 'report_out'
  }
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

<style lang="scss" scoped>
.color-palette {
  padding: 2px;
  border-radius: 3px;
  border: 1px solid #1560f6;
  background: #2d8fff42;

  &.huddle {
    border: 1px solid #1560f6;
    color: #1560f6;
    background: #2d8fff42;
  }

  &.one_on_one {
    border: 1px solid #c252f6;
    color: #c252f6;
    background: #c252f642;
  }

  &.retrospective {
    border: 1px solid #ff8a3c;
    color: #ff8a3c;
    background: #ff8a3c42;
  }

  &.win_win_report {
    border: 1px solid #34d188;
    color: #34d188;
    background: #34d18842;
  }

  &.report_out {
    border: 1px solid #ff4e66;
    color: #ff4e66;
    background: #fe4e6647;
  }
}
</style>