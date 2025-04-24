<template>
  <div>
    <div class="flex items-center mb-4">
      <div class="date-selected text-primary font-medium hidden lg:inline xl:hidden 2xl:inline dark:text-white">
        {{ dateFormatSelected }}
      </div>

      <Popper trigger="click-to-open">
        <template #trigger>
          <Button class="rounded-md py-[0.4rem] hidden lg:hidden xl:inline 2xl:hidden dark:!bg-black-600 dark:text-white" color="light" size="xs"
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
        <!-- day -->
        <div v-if="view == 'today'">
          <PerfectScrollbar id="calendar-scrollbar" class="w-full" :class="{ 'h-[400px]': totalDayActivities > 5 }">
            <CalendarItems :date="currentDate" :view="view" />
          </PerfectScrollbar>
        </div>
        <!-- week -->
        <div v-else-if="view == 'week'">
          <PerfectScrollbar id="calendar-scrollbar" class="w-full" :class="{ 'h-[400px]': totalWeekActivities > 5 }">
            <div class="calendar-column relative" v-for="day in weekDays" :key="day.name">
              <CalendarItems :date="day.date" :view="view" />
            </div>
          </PerfectScrollbar>
        </div>
        <!-- month -->
        <div v-else-if="view == 'month'">
          <PerfectScrollbar id="calendar-scrollbar" class="w-full" :class="{ 'h-[400px]': totalMonthActivities > 5 }">
            <DayOfMonth :view="view" :week="week" v-for="week in weeks" :key="week.start_date" />
          </PerfectScrollbar>
        </div>

        <div class="text-left mt-2">
          <RouterLink :to="{ name: 'calendar' }"
            class="whitespace-nowrap text-primary py-1 text-base font-medium dark:text-white" target="_blank">
            <Fa class="mr-1" :icon="['fal', 'arrow-right']" /> Open Calendar
          </RouterLink>
        </div>

      </div>
      <div v-else class="border text-gray-600 p-2 text-base text-center dark:border-gray-600 dark:text-black-400">{{ noActivities }}</div>
    </div>
  </div>

</template>

<script setup lang="ts">
// npm depdendencies
import { ref, computed, watch, type PropType, onMounted, type Ref } from 'vue'
import { format, endOfWeek, addDays, startOfDay, endOfDay, endOfMonth } from 'date-fns'
import { Button } from 'flowbite-vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// store
import { scheduleStore } from '@/stores/schedule/schedule'
import { authStore } from '@/stores/auth'

// composables
import useSchedule from '@/composables/utils/Schedule/useSchedule'

// types
import type { User } from '@/types/User/User'

// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Popper from '@/components/atomic-design/atoms/Popper.vue'

// relative components
import CalendarPreview from './components/CalendarPreview.vue';
import DayOfMonth from './components/DayOfMonth.vue'

import CalendarItems from './components/calendarItems/index.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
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


const weekDays = computed(() => {
  var days = []
  var i = 0

  while (addDays(scheduleStore().currentDate, i).getTime() <= scheduleStore().endOfWeek.getTime()) {
    var date = addDays(scheduleStore().currentDate, i)
    days.push({
      date: date,
      name: format(date, 'iiii'),
      day_of_month: format(date, 'dd')
    })
    i++
  }

  return days
})

const weeks = computed<any>(() => {
  var currentDate = new Date(); // Get the current date
  var currentMonth = scheduleStore().currentMonth; // Assuming this gives the current month
  var end_of_month = endOfMonth(currentMonth); // Get the end of the current month

  var weeks = [];
  var add = true;

  // Adjust the start of the week to the current date
  var start_of_week = currentDate;
  var end_of_week = endOfWeek(start_of_week, { weekStartsOn: 0 });

  while (add && start_of_week <= end_of_month) {
    // If the end of the week is beyond the end of the current month, adjust it
    if (end_of_week > end_of_month) {
      end_of_week = end_of_month;
    }

    weeks.push({
      start_of_week,
      end_of_week
    });

    // Move to the start of the next week
    start_of_week = addDays(end_of_week, 1);
    end_of_week = endOfWeek(start_of_week, { weekStartsOn: 0 });
  }

  return weeks;
});

const currentDay = computed(() => {
  return format(scheduleStore().currentDate, 'dd, MMMM yyyy')
})

const upcomingActivities: Ref<SelectedDate[]> = ref([])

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
const currentDate = computed(() => scheduleStore().currentDate)

// code to get the total recurring activities for TODAY
const totalDayActivities = computed(() => {
  let totalMatches = 0;

  scheduleStore().entries.forEach(schedule => {
    let match = useSchedule().checkIfScheduleInDate(schedule, currentDate.value) &&
      useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0);

    if (match) {
      totalMatches++;
    }
  });

  return totalMatches;
});

// code to get the total recurring activities for this WEEK
const totalWeekActivities = computed(() => {
  let totalMatches = 0;

  weekDays.value.forEach(day => {
    scheduleStore().entries.forEach(schedule => {
      let match = useSchedule().checkIfScheduleInDate(schedule, day.date) &&
        useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0);

      if (match) {
        totalMatches++;
      }
    });
  });
  return totalMatches;
});


const days = (week: any) => {
  const days = [];
  let add = true;
  let start_of_week = week.start_of_week;
  const end_of_month = endOfMonth(start_of_week);

  while (add && start_of_week <= end_of_month) {
    days.push(start_of_week);
    start_of_week = addDays(start_of_week, 1);

    // Check if the start of the next day exceeds the end of the month
    if (start_of_week > end_of_month) {
      add = false;
    }
  }

  return days;
};

// code to get the total recurring activities for this MONTH
const totalMonthActivities = computed(() => {
  let totalMatches = 0;

  weeks.value.forEach((week: any) => {
    const daysOfWeek = days(week);

    daysOfWeek.forEach(day => {
      scheduleStore().entries.forEach(schedule => {
        let match = useSchedule().checkIfScheduleInDate(schedule, day) &&
          useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0);

        if (match) {
          totalMatches++;
        }
      });
    });
  });
  return totalMatches;
});


function fetch() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  isLoading.value = true


  const params = {
    eager_loads: ['authScheduleUser', 'scheduleUsers.user.profile', 'scheduleable.latestSession'],
    user_id: props.current_member?.user_id,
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

  }).catch(() => {
    isLoading.value = false;
  });
}

onMounted(() => {
  fetch()
});

watch(() => view.value, () => {
  fetch()
}, { deep: true })

watch(() => scheduleStore().currentDate, () => {
  fetch()
})
</script>

<style lang="scss" scoped>
.color-palette {
  padding: 2px;
  border-radius: 3px;
  border: 1px solid #4D11F6;
  background: #4d11f62e;

  &.huddle {
    border: 1px solid #4D11F6;
    color: #4D11F6;
    background: #4d11f62e;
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