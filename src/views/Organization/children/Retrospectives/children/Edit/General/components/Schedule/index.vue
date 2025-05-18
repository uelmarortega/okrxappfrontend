<template>
  <div>
    <div class="flex items-start space-x-2 mb-2">
      <div class="w-2/5 space-y-2">
        <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Schedule
        </label>
        <div class="flex-grow">
          <DatePicker
            id="start_date"
            :form="form"
            field="start_date"
            :min-date="new Date()"
            @day-click="handleDayClick"
          />
        </div>
      </div>
      <div class="space-y-2">
        <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Time Slot
        </label>
        <div>
          <TimeSelect v-model:start-time="start_time" v-model:end-time="end_time" />
        </div>
      </div>
    </div>
    <div class="space-y-2">
      <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
        Frequency
      </label>
      <div>
        <Frequency @change="handleFrequencyChange" :form="scheduleForm" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'
import { addHours, format } from 'date-fns'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// custom types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// refs
const scheduleForm = ref(
  new Form({
    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      {
        alias: dayInitial(),
        name: format(new Date(), 'iiii'),
        day_of_week: 'day-' + format(new Date(), 'e')
      }
    ]
  })
)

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
const schedule = computed(() =>
  scheduleStore().entries.find(
    (i) =>
      i.scheduleable_id == props.retrospective.retrospective_id &&
      i.scheduleable_type == 'retrospective'
  )
)

// functions
function dayInitial() {
  let dayToday = format(new Date(), 'iiiiii')

  return !['Th', 'Sa', 'Su'].includes(dayToday) ? dayToday.charAt(0) : dayToday
}
function updateSchedule(details: {}, message: string) {
  if (schedule.value) {
    scheduleStore()
      .patch(schedule.value.schedule_id, new Form({ ...details }))
      .then(() => {
        toast.success(message, {
          position: 'top-right'
        })
      })
      .catch(() => {
        toast.error('Something went wrong.', {
          position: 'top-right'
        })
      })
  } else {
    createSchedule(details, message)
  }
}
function createSchedule(details: {}, message: string) {
  const form = new Form({
    scheduleable_id: props.retrospective.retrospective_id,
    scheduleable_type: 'retrospective',
    title: props.retrospective.name,
    start_date: format(new Date(), 'yyyy-MM-dd'),
    end_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: format(new Date(), 'HH:mm:ss'),
    end_time: format(addHours(new Date(), 1), 'HH:mm:ss'),
    is_recurring: false,
    status: 'on-schedule',
    participants: retrospectiveUserStore()
      .entries.filter((i) => i.retrospective_id == props.retrospective.retrospective_id)
      .map((i) => ({ user_id: i.user_id, role: i.role }))
  })

  form.update(details)

  scheduleStore()
    .post(form)
    .then(() => {
      toast.success(message, {
        position: 'top-right'
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right'
      })
    })
}
function handleDayClick(start_date: string) {
  updateSchedule({ start_date }, 'Schedule Updated')
}
function handleFrequencyChange() {
  updateSchedule(scheduleForm.value, 'Schedule Updated')
}

watch(
  () => schedule.value,
  () => {
    if (schedule.value) {
      scheduleForm.value.is_recurring = schedule.value.is_recurring
      scheduleForm.value.frequency = schedule.value.frequency || scheduleForm.value.frequency
      scheduleForm.value.frequency_number = schedule.value.frequency_number || scheduleForm.value.frequency_number
      scheduleForm.value.frequency_on = schedule.value.frequency_on || scheduleForm.value.frequency_on
      scheduleForm.value.frequency_days = schedule.value.frequency_days || scheduleForm.value.frequency_days
    }
  },
  { immediate: true }
)
</script>
