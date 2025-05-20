<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 dark:text-black-400">Schedule</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="date_time" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Date and Time
        </label>
        <div class="flex items-start space-x-2" id="date_time">
          <div class="">
            <!-- <DatePicker :form="form" field="start_date" :expanded="false" :min-date="new Date()" isFormInput/> -->
            <FormInput :form="form" field="start_date" :min="new Date().toISOString().split('T')[0]" type="date" />
          </div>
          <div class="">
            <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="frequency" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Frequency
        </label>
        <div>
          <Frequency :form="form" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
// import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
