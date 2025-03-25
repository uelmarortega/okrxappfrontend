<template>
  <div class="flex flex-col" :class="!isSameMonth(day, scheduleStore().currentMonth) ? 'is-not-current-month' : ''">
    <div class="flex p-1">
      <div class="ml-auto">
        <div class="text-sm day-text p-1 rounded dark:text-black-400" :class="isToday(day) ? 'is-today' : ''">
          {{ useDateFormatter().formatDate(day, 'd') }}
        </div>
      </div>
    </div>
    <div class="grow flex flex-col">
      <Schedules :filter="filter" :day="day" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { isSameMonth, isToday } from 'date-fns';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// relative components
import Schedules from './components/Schedules/index.vue';

defineProps({
  day: {
    type: Date,
    required: true
  },
  filter: {
    type: Object,
    required: true
  }
})
</script>
<style lang="scss" scoped>
.is-not-current-month {
  background: #f1f1f1;
}

.dark .is-not-current-month {
  background: #1f2937;
}

.day-text {
  min-width: 25px;
  text-align: center;

  &.is-today {
    color: white;
    background: #4D11F6;
  }
}
</style>