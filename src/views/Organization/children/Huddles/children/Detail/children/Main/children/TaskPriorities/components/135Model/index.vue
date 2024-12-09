<template>
  <div v-if="currentDate">
    <div>
      <!-- default daily -->
      <div class="flex p-3" v-if="huddle?.task_frequency == 'daily'">
        <div class="font-medium" v-if="isPrevious">Previous Day <span v-if="isToday" class="text-success">(Today)</span>
        </div>
        <div class="font-medium" v-else>Selected Date <span v-if="isToday" class="text-success">(Today)</span> </div>
        <div class="ml-auto font-medium" v-if="!isPrevious">
          {{ useDateFormatter().formatDate(currentDate) }}
        </div>
        <DatePicker class="ml-auto font-medium" v-else v-model="currentDate" @update:modelValue="fetch" />
      </div>
      <!-- weekly -->
      <div class="flex p-3" v-else>
        <div class="font-medium" v-if="isPrevious">Previous Week
          <span v-if="isThisWeekCheck" class="text-success">(This
            Week)</span>
        </div>
        <div class="font-medium" v-else>Selected Week <span v-if="isThisWeekCheck" class="text-success">(This
            Week)</span>
        </div>
        <div class="ml-auto font-medium" v-if="!isPrevious">
          {{ formattedWeekRange }}
        </div>

        <DatePickerWeekly class="ml-auto font-medium" v-else v-model="selectedWeek" @update:modelValue="fetch" />
      </div>

    </div>
    <WordBarometer :date="currentDate" :huddleUser="huddleUser" :firstDateInWeek="formattedFirstDay"
      :lastDateInWeek="formattedLastDay" v-if="huddle?.check_in_format == 'word_barometer'" />

    <TopWin :date="currentDate" :huddle="huddle" :firstDateInWeek="formattedFirstDay" :lastDateInWeek="formattedLastDay"
      :huddleUser="huddleUser" v-else />

    <div v-if="!isLoading">
      <Group class="mb-3 border-b" :readOnly="isDatePassed" :limit="1" :huddleUser="huddleUser"
        :currentDate="currentDate" priority="1-big" label="1 Big Thing" :taskPriorities="taskPriorities"
        :firstDateInWeek="formattedFirstDay" :lastDateInWeek="formattedLastDay" />
      <Group class="mb-3 border-b" :readOnly="isDatePassed" :limit="3" :huddleUser="huddleUser"
        :currentDate="currentDate" priority="3-medium" label="3 Medium Things" :taskPriorities="taskPriorities"
        :firstDateInWeek="formattedFirstDay" :lastDateInWeek="formattedLastDay" />
      <Group :readOnly="isDatePassed" :limit="5" :huddleUser="huddleUser" :currentDate="currentDate" priority="5-small"
        label="5 Small Things" :taskPriorities="taskPriorities" :firstDateInWeek="formattedFirstDay"
        :lastDateInWeek="formattedLastDay" />

      <ClearAPath :huddleUser="huddleUser" :taskPriorities="taskPriorities" :readOnly="isDatePassed" />
    </div>
    <div v-else class="animate-pulse space-y-6">
      <div class="mb-3 border-b p-3">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded"></div>
        </div>
      </div>
      <div class="mb-3 border-b p-3">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded"></div>
        </div>
      </div>
      <div class="p-3">
        <div class="space-y-3">
          <div class="h-5 bg-slate-200 rounded"></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue'
import { format, isSameDay, parseISO, startOfDay, startOfWeek, endOfWeek, isThisWeek } from 'date-fns'
import { useRoute } from 'vue-router'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// custom types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'
import { taskStore } from '@/stores/task/task'
import { sessionStore } from '@/stores/session/session'
import { huddleStore } from '@/stores/huddle/huddle'

// relative components
import Group from './components/Group/index.vue'
import WordBarometer from './components/WordBarometer/index.vue'
import TopWin from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/TopWin/index.vue'
import ClearAPath from './components/ClearAPath/index.vue'
import DatePicker from './components/DatePicker.vue'
import DatePickerWeekly from './components/DatePickerWeekly.vue'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  date: {
    type: String,
    default: null
  },
  isPrevious: {
    type: Boolean,
    default: false
  },
})

// state
const isLoading = ref(false)
const abortController: any = ref(null)
const currentDate = ref()
const route = useRoute()

// computed
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id)
)

const isDatePassed = computed(() => {
  const date = parseISO(currentDate.value)

  return date.getTime() < startOfDay(new Date()).getTime()
})


const isToday = computed(() => isSameDay(parseISO(currentDate.value), new Date()))
const isThisWeekCheck = computed(() => {
  const parsedDate = parseISO(props.date);
  return isThisWeek(parsedDate, { weekStartsOn: 1 });
});


// First and last days of the current week
const firstDayOfWeek = computed(() =>
  startOfWeek(parseISO(currentDate.value), { weekStartsOn: 1 }) // Monday
);
const lastDayOfWeek = computed(() =>
  endOfWeek(parseISO(currentDate.value), { weekStartsOn: 1 }) // Sunday
);

const formattedFirstDay = computed(() => format(firstDayOfWeek.value, 'yyyy-MM-dd'))
const formattedLastDay = computed(() => format(lastDayOfWeek.value, 'yyyy-MM-dd'))

// Formatted range
const formattedWeekRange = computed(() => {
  const firstDay = firstDayOfWeek.value;
  const lastDay = lastDayOfWeek.value;

  const firstDayFormatted = format(firstDay, 'dd MMM'); // e.g., "Nov 25"
  const lastDayFormatted = format(lastDay, 'dd MMM, yyyy'); // e.g., "Dec 1, 2024"

  return `${firstDayFormatted} - ${lastDayFormatted}`;
});


const selectedWeek = computed({
  get() {
    return {
      start: formattedFirstDay.value,
      end: formattedLastDay.value,
    };
  },
  set(newValue: { start: string, end: string }) {
    currentDate.value = newValue.start;
  }
});

const taskPriorities = computed(() =>
  taskPriorityStore()
    .entries.filter((i) => {
      const isWeekly = huddle.value?.task_frequency === 'weekly';
      const isWithinDateRange = isWeekly
        ? i.priority_date >= formattedFirstDay.value && i.due_date <= formattedLastDay.value
        : i.priority_date === currentDate.value;

      return (
        isWithinDateRange &&
        i.user_id === props.huddleUser.user_id &&
        i.huddle_id === props.huddleUser.huddle_id
      );
    })
);

// methods
function getCurrentOrEarlierPriorityDate() {
  if (!isDatePassed.value) return props.date;

  const task_priorities = taskPriorityStore()
    .entries.filter((i: any) =>
      i.user_id === sessionStore().meta?.current_user_id &&
      i.huddle_id === props.huddleUser.huddle_id
    )
    .sort((a: any, b: any) => b.priority_date.localeCompare(a.priority_date));

  // if (huddle.value?.task_frequency === 'daily') {
  return task_priorities.find((i: any) => i.priority_date <= currentDate.value)?.priority_date;
  // }
  // if (huddle.value?.task_frequency === 'weekly') {
  //   return task_priorities.find(
  //     (i: any) =>
  //       i.priority_date >= formattedFirstDay.value && i.due_date <= formattedLastDay.value
  //   )?.priority_date;
  // }
  // return null; // Default return if no date is found
}


function fetch() {
  if (abortController.value) {
    abortController.value.abort()
  }
  abortController.value = new AbortController()

  isLoading.value = true

  const dateRange = huddle.value?.task_frequency === 'weekly'
    ? { priority_date_range: JSON.stringify({ from: formattedFirstDay.value, to: formattedLastDay.value }) }
    : {};

  const params: any = {
    user_id: props.huddleUser.user_id,
    not_paginated: true,
    eager_loads: ['task.powerMoves.okrx', 'task.taskLinks.linkedTask.assignee.profile'],
    huddle_id: props.huddleUser.huddle_id,
    ...dateRange
  }

  if (huddle.value?.task_frequency == 'daily') {
    if (isDatePassed.value) {
      params.or_earlier_priority_date = currentDate.value
    } else {
      params.priority_date = currentDate.value
    }
  }

  taskPriorityStore()
    .get({
      params,
      use_fetch_history: true,
      abort_controller: abortController.value
    })
    .then(() => {
      //navigate to getCurrentOrEarlierPriorityDate method
      //right now the auto detection for current or earlier is only available for daily
      //not advisable for weekly
      if (props.isPrevious && huddle.value?.task_frequency == 'daily') {
        const date = getCurrentOrEarlierPriorityDate()
        if (date) {
          currentDate.value = date
        }
      }
      isLoading.value = false
    })
}

onMounted(async () => {
  await taskPriorityStore().listen(props.huddleUser.huddle_id)
  await taskStore().listen(props.huddleUser.organization_id)
  currentDate.value = props.date

  fetch()
})

watch(
  () => [props.date, props.huddleUser],
  () => {
    currentDate.value = props.date
    fetch()
  }
)
</script>
