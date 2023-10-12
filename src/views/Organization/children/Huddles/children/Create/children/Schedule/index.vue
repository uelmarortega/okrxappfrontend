<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Schedule</h6>
    <h6 class="text-gray-600 font-normal mb-6">
      Date, time and frequency that the huddle is happening
    </h6>
    <div class="space-y-4">
      <div class="space-y-2 w-2/5">
        <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Start Date
        </label>
        <FormInput :form="form" field="start_date" />
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Frequency
        </label>
        <Frequency :form="form" />
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal"
          >Time Slot</label
        >
        <div class="w-7/12">
          <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
        </div>
        <YesNoToggleVue v-model="form.start_automatically" />
        <span class="ml-1 text-gray-500 font-[400] text-sm"
          >Automatically start huddle on the scheduled time</span
        >
      </div>
      <div class="mb-3">
        <h1 class="font-normal text-gray-700">Report duration per member</h1>
      </div>
      <div class="space-y-1">
        <label for="default_duration_per_member" class="text-base text-gray-500 font-normal"
          >Time allocated for each member to report</label
        >
        <div>
          <InputMinute
            v-model="form.default_duration_per_member"
            text="minute(s)"
            :icon="{ type: 'fal', name: 'hourglass-half' }"
          />
        </div>
      </div>
      <div class="space-y-2">
        <h1 class="font-normal text-gray-700">Notifications</h1>
        <YesNoToggleVue v-model="form.remind" label="Send Reminder" />
      </div>
      <div class="space-y-1">
        <label for="remind_minutes" class="text-base text-gray-500 font-normal"
          >Members will be notified before the huddle starts.</label
        >
        <div>
          <InputMinute v-model="form.remind_minutes" />
        </div>
      </div>
      <div class="space-y-2">
        <YesNoToggleVue v-model="form.notify_users" label="Notify members after saving" />
        <p class="text-base text-gray-500 font-normal">
          The huddle member and observers will receive an email invitation to this huddle.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import Select from '@/components/atomic-design/atoms/Select.vue'
import YesNoToggleVue from '@/components/atomic-design/atoms/YesNoToggle.vue'
import DaysInput from '@/components/atomic-design/molecules/DaysInput.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
import { format } from 'date-fns'
import { computed } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const startDate = computed(() => {
  return props.form.start_date ? new Date(props.form.start_date) : new Date()
})

const recuringOptions = [
  { text: 'Does not repeat', value: false },
  { text: 'Repeat', value: true }
]

const frequencyMonthOptions = computed(() => {
  let dayString = format(startDate.value, 'd')
  let monthString = format(startDate.value, 'io eeee')
  if (props.form.frequency === 'year') {
    dayString = dayString.concat(' of ', format(startDate.value, 'MMMM'))
    monthString = monthString.concat(' of ', format(startDate.value, 'MMMM'))
  }

  return [
    { text: `On day ${dayString}`, value: 'day-of-month' },
    { text: `On the ${monthString}`, value: 'day-of-week' }
  ]
})

const frequency = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' }
]

const frequencyNumbers = computed(() => {
  var numbers = []
  for (var i = 1; i <= 100; i++) {
    numbers.push({ label: i, value: i })
  }
  return numbers
})
</script>
