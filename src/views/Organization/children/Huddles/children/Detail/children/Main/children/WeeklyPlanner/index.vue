<template>
  <div class="h-full flex flex-col">
    <div class="flex week-days">
      <PreviousWeekBtn @navigate="navigateToPreviousWeek" />
      <Day class="flex-1" @navigate="navigateToNexWeek" v-for="day in weekDays" :date="day" :key="day.getTime()" />
    </div>
    <div class="task-container flex flex-col flex-1">
      {{ isPast(subMinutes(new Date, 10)) }}
      <!-- <Model135Tasks :weekDays="weekDays" :huddle="huddle" /> -->
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { addDays, isPast, startOfDay, subMinutes } from 'date-fns';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';

// relative components
import Day from './components/Day.vue';
import PreviousWeekBtn from './components/PreviousWeekBtn.vue';
import Model135Tasks from './components/Model135Tasks/index.vue';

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

// functions
function navigateToPreviousWeek() {
  // 
}
function navigateToNexWeek() {
  // 
}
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