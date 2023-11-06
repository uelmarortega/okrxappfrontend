<template>
  <div>
    <div
      class="day ml-1 rounded text-center p-1"
      :class="cssClass"
      :data-tooltip-target="useDateFormatter().formatDate(day.date)"
      data-tooltip-trigger="hover"
      :title="useDateFormatter().formatDate(day.date)"
      :id="useDateFormatter().formatDate(day.date)"
    >
      {{ day.label }}
    </div>
    <Tooltip ref="tooltip" :triggerElId="useDateFormatter().formatDate(day.date) + ''">
      <div class="text-center">
        <span class="text-success"> {{ day.day }} </span>
        <div class="text-xs">
          {{ useDateFormatter().formatDate(day.date) }}
        </div>
      </div>
    </Tooltip>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { parseISO, startOfDay } from 'date-fns'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'
import { computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  }
})

// computed
const selectedDate = computed(() => parseISO(taskPriorityStore().current_date))
const currentDate = computed(() => startOfDay(new Date()))
const cssClass = computed(() => {
  var date = parseISO(props.day.date)

  if (date.getTime() == selectedDate.value.getTime()) {
    return '!bg-green-400 text-white shadow-sm'
  } else if (date.getTime() <= currentDate.value.getTime()) {
    return 'bg-white border'
  } else {
    return 'in-active border'
  }
})
</script>
<style lang="scss" scoped>
.day {
  background: white;
  width: 30px;
  cursor: pointer;

  &.in-active {
    background: #d9dde1;
  }
}
</style>
