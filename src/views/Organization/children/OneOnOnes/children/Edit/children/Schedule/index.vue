<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">Schedule</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="date_time" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Time
        </label>
        <div class="flex items-start space-x-2" id="date_time">
          <TimeSelect v-model:start-time="start_time" v-model:end-time="end_time" />
        </div>
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Frequency
        </label>
        <div>
          <Frequency :form="form" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'

//utils
import { computed, watch } from 'vue'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-bootstrap.css'

//store
import { scheduleStore } from '@/stores/schedule/schedule'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const toast = useToast()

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

watch(() => props.form.is_recurring, () => {
  updateSchedule({
    ...props.form.is_recurring,
    ...props.form.frequency,
    ...props.form.frequency_number,
    ...props.form.frequency_on,
    ...props.form.frequency_days,
  }, 'Schedule Updated')
})

watch(() => props.form.frequency, () => {
  updateSchedule({
    ...props.form.frequency,
  }, 'Schedule Updated')
})

watch(() => props.form.frequency_number, () => {
  updateSchedule({
    ...props.form.frequency_number,
  }, 'Schedule Updated')
})

watch(() => props.form.frequency_on, () => {
  updateSchedule({
    ...props.form.frequency_on,
  }, 'Schedule Updated')
})

watch(() => props.form.frequency_days, (frequency_days) => {
  console.log(props.form.frequency_days)
  updateSchedule({
    frequency_days: frequency_days,
  }, 'Schedule Updated')
}, { deep: true })

</script>
