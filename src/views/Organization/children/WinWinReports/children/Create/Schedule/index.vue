<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900 dark:text-white">Scheduling</h6>
    <div class="space-y-4">
      <div class="flex space-x-4">
        <RadioGroup
          v-model="form.is_during_1on1"
          :options="schedulingOptions"
          name="scheduling-options"
        />
      </div>

      <div class="space-y-1" v-if="form.is_during_1on1">
        <label for="1_1_session" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
          Select your 1:1 Session
        </label>
        <OneOnOneSearchSelect
          id="client"
          @selected-item="handleOneOneOneSelected"
          @clearItem="handleOneOneOneRemoved"
          :form="form"
          field="one_on_one_id"
          useSlot
        >
          <template v-slot:default="item">
            {{ item.name }}
          </template>
        </OneOnOneSearchSelect>
      </div>

      <div class="flex items-start space-x-6">
        <div class="space-y-1 w-[35%]">
          <label for="review_date" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Review Date
          </label>
          <!-- <DatePicker
            id="start_date"
            :form="form"
            field="start_date"
            :disabled-dates="disabledDates"
            isFormInput
          /> -->
          <FormInput :form="form" field="start_date" :min="new Date().toISOString().split('T')[0]" type="date" />
        </div>
        <div class="space-y-1">
          <label for="time_slot" class="text-[.875rem] text-gray-600 font-normal leading-normal dark:text-black-400">
            Time Slot
          </label>
          <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
        </div>
      </div>

      <div class="space-y-1">
        <label for="send_reminders" class="text-[.875rem] text-gray-900 font-normal leading-normal dark:text-black-400">
          Send Reminders
        </label>
        <div class="w-1/2">
          <Select :form="form" field="days_reminder" :options="reminders" />
        </div>
        <h6 class="text-gray-600 leading-normal dark:text-black-400">
          Within these days before the review, the WIN:WIN structure cannot be changed.
        </h6>
      </div>

      <!-- Recurrences -->
      <Recurrences :form="form" />
      <Integration :form="form" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

//types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
// import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import OneOnOneSearchSelect from '@/components/atomic-design/molecules/OneOnOneSearchSelect.vue'
import Integration from '@/components/atomic-design/molecules/Schedule/Integration.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// relative components
import Recurrences from './components/Recurrences/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

const schedulingOptions = [
  { text: 'During 1:1 Session', value: true },
  { text: 'Open Date', value: false }
]

const reminders = [
  { label: '1 week before', value: 7 },
  { label: '2 weeks before', value: 14 }
]

const selectedOneOnOne = ref<OneOnOne | null>(null)
const disabledDates = computed(() => {
  if (props.form.is_during_1_on_1 && selectedOneOnOne.value?.schedule?.is_recurring) {
    return [1, 2, 3, 4, 5, 6, 7].filter(
      (day) =>
        day !==
        Number(selectedOneOnOne.value?.schedule?.frequency_days[0].day_of_week.split('-')[1])
    )
  }
  return undefined
})

function handleOneOneOneSelected(one_on_one: OneOnOne) {
  props.form.one_on_one_id = one_on_one.one_on_one_id
  selectedOneOnOne.value = one_on_one
}

function handleOneOneOneRemoved() {
  props.form.one_on_one_id = null
  selectedOneOnOne.value = null
}
</script>
