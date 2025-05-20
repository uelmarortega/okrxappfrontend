<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 dark:text-white">Schedule</h6>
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
      <div class="space-y-2">
        <label for="reminder" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
          Reminder
        </label>
        <div>
          <YesNoToggle v-model="form.enable_reminder" label="Send Reminder" />
        </div>
        <p class="text-gray-500 text-sm dark:text-black-400">Members will be notified before the 1-on-1 starts.</p>
        <div class="w-[10.5rem]">
          <InputMinute v-model="form.reminder_minutes" />
        </div>
      </div>

      <Integration :form="form" />
    </div>
  </div>
</template>

<script setup>
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'
// import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'
import Integration from '@/components/atomic-design/molecules/Schedule/Integration.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
