<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900">Scheduling</h6>
    <div class="space-y-4">
      <div class="flex space-x-4">
        <template v-for="option in schedulingOptions" :key="option">
          <div class="flex space-x-0.5">
            <Radio
              name="default radio"
              v-model="form.is_during_1_on_1"
              :value="option.value"
              :checked="form.is_during_1_on_1 === option.value"
            >
              <label>{{ option.text }}</label>
            </Radio>
          </div>
        </template>
      </div>
      <div class="space-y-1">
        <label for="1_1_session" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Select your 1:1 Session
        </label>
        <FormInput :form="form" />
      </div>
      <div class="flex items-center space-x-6">
        <div class="space-y-1 w-[35%]">
          <label for="review_date" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Review Date
          </label>
          <FormInput :form="form" />
        </div>
        <div class="space-y-1">
          <label for="time_slot" class="text-[.875rem] text-gray-600 font-normal leading-normal">
            Time Slot
          </label>
          <TimeSelect :form="form" />
        </div>
      </div>
      <div class="space-y-1">
        <label for="send_reminders" class="text-[.875rem] text-gray-600 font-normal leading-normal">
          Send Reminders
        </label>
        <div class="w-1/2">
          <Select :form="form" :options="reminders" />
        </div>
        <h6 class="text-gray-600 leading-normal">
          Within these days before the review, the WIN:WIN structure cannot be changed.
        </h6>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const schedulingOptions = computed(() => {
  return [
    { text: 'During 1:1 Session', value: true },
    { text: 'Open Date', value: false }
  ]
})

const reminders = computed(() => {
  return [
    { label: '1 week before', value: 7 },
    { label: '2 weeks before', value: 14 }
  ]
})
</script>
