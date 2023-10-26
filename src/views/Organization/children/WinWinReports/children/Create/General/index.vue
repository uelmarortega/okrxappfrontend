<template>
  <div class="">
    <h6 class="mb-4 font-normal text-gray-900">WIN:WIN Type</h6>
    <div class="space-y-4">
      <div class="space-y-1">
        <label
          for="review_type"
          class="text-[.875rem] text-gray-600 font-normal leading-normal"
        >
          Select type of review
        </label>
        <Select :form="form" :options="review_options" />
      </div>
      <div class="space-y-1">
        <label
          for="client"
          class="text-[.875rem] text-gray-600 font-normal leading-normal"
        >
          Client
        </label>
        <FormInput :form="form" field="action" />
      </div>
      <h1 class="text-gray-900 text-[.875rem] leading-normal">Report Overview</h1>
      <div class="flex items-center space-x-2">
        <div class="space-y-1 w-full">
          <label
            for="employee_name"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Employee Name
          </label>
          <FormInput :form="form" field="action" />
        </div>
        <div class="space-y-1 w-full">
          <label
            for="reviewer"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Reviewer/Facilitator
          </label>
          <FormInput :form="form" field="action" />
        </div>
      </div>
      <div class="space-y-1 w-1/2">
        <label
          for="role"
          class="text-[.875rem] text-gray-600 font-normal leading-normal"
        >
          Role/Position
        </label>
        <FormInput :form="form" field="action" />
      </div>
      <div class="flex items-center space-x-2">
        <div class="space-y-1 w-full">
          <label
            for="employee_start_date"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Employee Start Date
          </label>
          <FormInput :form="form" field="action" />
        </div>
        <div class="space-y-1 w-full">
          <label
            for="period_covered"
            class="text-[.875rem] text-gray-600 font-normal leading-normal"
          >
            Period Covered <span class="text-sm text-gray-500">(for this report)</span>
          </label>
          <FormInput :form="form" field="action" />
        </div>
      </div>
      <div class="space-y-1">
        <label
          for="custom_title"
          class="text-[.875rem] text-gray-600 font-normal leading-normal"
        >
          Custom Title
        </label>
        <FormInput :form="form" field="action" />
      </div>
      <div class="space-y-1">
        <label
          for="observers"
          class="text-[.875rem] text-gray-600 font-normal leading-normal"
        >
          Observers
        </label>
        <FormInput :form="form" field="action" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
// import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'
// import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const review_options = [
  { label: 'Select Review Type', value: null },
  { label: 'No Cadence/Out-of-Period Review', value: 'No Cadence/Out-of-Period Review' },
  { label: '30 Days Performance Review', value: '30 Days Performance Review' },
  { label: '90 Days Performance Review', value: '90 Days Performance Review' },
  { label: '5th Month Performance Review', value: '5th Month Performance Review' },
  { label: 'Quarterly Review', value: 'Quarterly Review' },
  { label: 'Annual Performance Review', value: 'Annual Performance Review' }
]
</script>
