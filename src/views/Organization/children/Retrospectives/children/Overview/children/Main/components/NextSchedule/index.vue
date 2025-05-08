<template>
  <div class="mx-4 mb-5">
    <div class="text-md mb-3 dark:text-white" v-if="nextSchedule">
      {{ isSessionToday ? "Today's" : 'Next' }} Retrospective Schedule
    </div>

    <div class="bg-blue-600 text-white rounded py-4 px-6">
      <div class="flex">
        <div class="h-full flex flex-col justify-center items-center border-right text-right pr-3">
          <h1 class="font-weight-normal text-5xl">{{ reviewDay }}</h1>
          <p class="text-[16px]">{{ reviewMonthYear }}</p>
        </div>
        <div class="flex flex-col justify-center border-l px-4 dark:border-l-gray-600">
          <p class="text-md font-semibold">{{ retrospective.name }}</p>
          <p class="whitespace-nowrap" v-if="schedule">
            <TimeSchedule :time="schedule" />
          </p>
        </div>

        <div class="flex flex-col justify-center ml-auto">
          <ActionBtn :retrospective="retrospective" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { format, isSameDay } from 'date-fns'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// enums
import Model from '@/enum/modules/Model'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'
import { timerStore } from '@/stores/timer'

// common components
import TimeSchedule from '@/components/atomic-design/atoms/TimeSchedule.vue'
import getNextSchedule from '@/lib/Schedule/GetNextSchedule'

// relative components
import ActionBtn from './components/ActionBtn.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const schedule = computed(() => scheduleStore().entries.find( (i) => i.scheduleable_id === props.retrospective.retrospective_id && i.scheduleable_type === Model.Retrospective)
)
const reviewDay = computed(() => {
  return nextSchedule.value ? format(nextSchedule.value, 'dd') : ''
})
const reviewMonthYear = computed(() => {
  return nextSchedule.value ? format(nextSchedule.value, 'MMM yy') : ''
})
const nextSchedule = computed(() => (schedule.value ? getNextSchedule(schedule.value) : null))
const isSessionToday = computed(() =>
  nextSchedule.value ? isSameDay(timerStore().date, nextSchedule.value) : false
)
</script>
