<template>
  <div class="task-priorities">
    <Big @focus-to-another-input="focusToMediumInput" class="priority-group" :weekDays="weekDays" :huddle="huddle" />
    <Medium @focus-to-another-input="focusToSmallTasksInput" ref="mediumTasks" class="priority-group" :weekDays="weekDays"
      :huddle="huddle" />
    <SmallTasks @focus-to-another-input="focusToSmallTasksInput" ref="smallTasks"
      class="priority-group" :weekDays="weekDays" :huddle="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// relative components
import Big from './components/Big/index.vue'
import Medium from './components/Medium/index.vue'
import SmallTasks from './components/SmallTasks/index.vue'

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

// refs
const mediumTasks = ref<InstanceType<typeof Medium>>()
const smallTasks = ref<InstanceType<typeof SmallTasks>>()

// functions
function focusToMediumInput(date: Date) {
  mediumTasks.value.focusToInput(date)
}
function focusToSmallTasksInput(date: Date) {
  smallTasks.value.focusToInput(date)
}
</script>
<style lang="scss" scoped>
.task-priorities {
    padding-top: 40px;
}

.priority-group {
    position: relative;
    flex: 1;
    border-bottom: 1px dashed #c2c2c2;
    padding-left: 30px;
}
</style>