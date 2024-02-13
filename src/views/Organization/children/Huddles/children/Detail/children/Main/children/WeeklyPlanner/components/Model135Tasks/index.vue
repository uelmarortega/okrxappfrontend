<template>
  <div class="task-priorities">
    <Big @focus-to-another-input="focusToMediumInput" class="priority-group" :weekDays="weekDays" :huddle="huddle" />
    <!-- <medium @focus-to-another-input="focusToSmallTasksInput" ref="medium" class="priority-group" :weekDays="weekDays"
      :huddle="huddle" />
    <SmallTasks @focus-to-another-input="$evt => $emit('focus-to-backlog-input', $evt)" ref="SmallTasks"
      class="priority-group" :weekDays="weekDays" :huddle="huddle" /> -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// relative components
import Big from './components/Big/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  weekDays: {
    type: Array as PropType<Date[]>,
    required: true
  },
})

// state

// functions
function focusToMediumInput(date: Date) {
  // this.$refs.medium.focusToInput(date)
}
function focusToSmallTasksInput(date: Date) {
  // this.$refs.SmallTasks.focusToInput(date)
}
</script>