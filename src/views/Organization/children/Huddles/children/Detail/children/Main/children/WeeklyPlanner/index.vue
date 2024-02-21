<template>
  <div class="h-full flex flex-col relative">
    <div class="flex week-days">
      <PreviousWeekBtn @navigate="navigateToPreviousWeek" />
      <Day class="flex-1" @navigate="navigateToNexWeek" v-for="day in weekDays" :date="day" :key="day.getTime()" />
    </div>
    <div class="task-container flex flex-col flex-1">
      <Model135Tasks :weekDays="weekDays" :huddle="huddle" />
      <Backlog ref="backlog" :weekDays="weekDays" :huddle="huddle" />
    </div>

    <div v-if="taskPriorityStore().isWeeklyPlannerBusy" class="absolute h-full w-full z-10 cursor-progress">
      <div class="absolute-center">
        <Spinner size="10" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue';
import { addDays, addWeeks, endOfWeek, format, subWeeks } from 'date-fns';
import { Spinner } from 'flowbite-vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';

// relative components
import Day from './components/Day.vue';
import PreviousWeekBtn from './components/PreviousWeekBtn.vue';
import Model135Tasks from './components/Model135Tasks/index.vue';
import Backlog from './components/Backlog/index.vue';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
})

// computed
const weekDays = computed(() => {
  let days = [];

  for (let i = 0; i < 7; i++) {
    days.push(addDays(taskPriorityStore().currentWeek, i));
  }
  return days
})

let abortController: AbortController | null = null

// functions
function fetch() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  taskPriorityStore().setIsWeeklyPlannerBusy(true)

  taskPriorityStore().get({
    params: {
      huddle_id: props.huddle.huddle_id,
      user_id: props.userId,
      date_range: [
        format(taskPriorityStore().currentWeek, 'yyyy-MM-dd'),
        format(endOfWeek(taskPriorityStore().currentWeek), 'yyyy-MM-dd'),
      ],
      eager_loads: ['task.assignee.profile'],
      not_paginated: true
    },
    abort_controller: abortController,
    use_fetch_history: true,
  })
  .then(() => {
    taskPriorityStore().setIsWeeklyPlannerBusy(false)
  })
}
function navigateToPreviousWeek() {
  taskPriorityStore().setCurrentWeek(subWeeks(taskPriorityStore().currentWeek, 1))
}
function navigateToNexWeek() {
  taskPriorityStore().setCurrentWeek(addWeeks(taskPriorityStore().currentWeek, 1))
}

watch(() => [props.userId, taskPriorityStore().currentWeek], () => {
  fetch()
}, { immediate: true })
</script>
<style lang="scss" scoped>
.calendar {
  min-height: 100%;
}

.task-container {
  min-height: 100%;
  position: relative;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.week-days {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding-left: 30px;
}
</style>