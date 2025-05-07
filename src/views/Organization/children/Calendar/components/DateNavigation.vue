<template>
  <div class="date-navigation flex justify-center items-center py-2 bg-white dark:bg-black-900">
    <button @click="prev">
      <Fa :icon="['fal', 'arrow-left']" class="dark:text-white" />
    </button>
    <div class="px-3">
      <Popper trigger="click-to-open">
        <template #trigger>
          <a href="javascript:void(0)" class="cursor-pointer text-primary dark:text-white">
            {{ dateFormatSelected }}
          </a>
        </template>
        <template #default="{ }">
          <CalendarPreview :view="view" />
        </template>
      </Popper>
    </div>
    <button @click="next">
      <Fa :icon="['fal', 'arrow-right']" class="dark:text-white" />
    </button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed } from 'vue'
import { addDays, addMonths, addWeeks, endOfWeek, format, startOfMonth, startOfWeek, subDays, subMonths, subWeeks } from 'date-fns'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'

//relative components
import CalendarPreview from './CalendarPreview.vue'

// store
import { scheduleStore } from '@/stores/schedule/schedule'

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const dateFormatSelected = computed(() => {
  if (props.view == 'day') {
    return format(scheduleStore().currentDate, 'dd MMMM yyyy')
  } else if (props.view == 'week') {
    return (
      format(startOfWeek(scheduleStore().currentDate), 'dd MMMM') +
      ' - ' +
      format(endOfWeek(scheduleStore().currentDate), 'dd MMMM yyyy')
    )
  } else if (props.view == 'month') {
    return format(startOfMonth(scheduleStore().currentDate), 'MMMM yyyy')
  }
  return ''
})

// methods
function prev() {
  switch (props.view) {
    case 'day':
      return scheduleStore().setCurrentDate(subDays(scheduleStore().currentDate, 1))
    case 'week':
      return scheduleStore().setCurrentDate(subWeeks(scheduleStore().currentDate, 1))
    case 'month':
      return scheduleStore().setCurrentDate(subMonths(scheduleStore().currentDate, 1))
  }
}
function next() {
  switch (props.view) {
    case 'day':
      return scheduleStore().setCurrentDate(addDays(scheduleStore().currentDate, 1))
    case 'week':
      return scheduleStore().setCurrentDate(addWeeks(scheduleStore().currentDate, 1))
    case 'month':
      return scheduleStore().setCurrentDate(addMonths(scheduleStore().currentDate, 1))
  }
}
</script>