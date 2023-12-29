<template>
  <div class="flex items-start space-x-2">
    <div class="w-2/5 space-y-2">
      <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
        Schedule
      </label>
      <div class="flex-grow">
        <DatePicker id="start_date" :form="form" field="start_date" :min-date="new Date()" @day-click="handleDayClick" />
      </div>
    </div>
    <div class="space-y-2">
      <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal">
        Time Slot
      </label>
      <div>
        <TimeSelect v-model:start-time="start_time" v-model:end-time="end_time" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// custom types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})

const start_time = computed({
  get() {
    return props.form.start_time
  },
  set(start_time: string) {
    props.form.start_time = start_time
    updateSchedule({ start_time }, 'Start Time Updated')
  }
})

const end_time = computed({
  get() {
    return props.form.end_time
  },
  set(end_time: string) {
    props.form.end_time = end_time
    updateSchedule({ end_time }, 'End Time Updated')
  }
})

// functions
function updateSchedule(details: {}, message: string) {
  scheduleStore()
    .patch(
      Number(props.form.schedule_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}
function handleDayClick(start_date: string) {
  updateSchedule({ start_date }, 'Schedule Updated')
}
</script>