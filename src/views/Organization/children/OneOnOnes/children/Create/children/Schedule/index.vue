<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">Schedule</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="date_time" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Date and Time
        </label>
        <div class="flex items-center w-4/5 space-x-2">
          <div class="flex-grow">
            <FormInput :form="form" />
          </div>
          <div class="flex items-center space-x-4">
            <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
            <div>
              <p class="text-base text-gray-600 font-normal">(30 Minutes)</p>
            </div>
          </div>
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
      <div class="space-y-2">
        <label for="reminder" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Reminder
        </label>
        <div>
          <YesNoToggle v-model="form.enable_reminder" label="Send Reminder" />
        </div>
        <p class="text-gray-500 text-sm">Members will be notified before the 1-on-1 starts.</p>
        <InputMinute v-model="form.remind_minutes" />
      </div>
    </div>
  </div>
</template>

<script setup>
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'
import Frequency from '@/components/atomic-design/molecules/Frequency.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
