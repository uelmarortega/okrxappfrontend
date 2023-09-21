<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900">Schedule</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="custom_room_name" class="text-sm text-gray-800 font-normal">
          Date and Time
        </label>
        <div class="flex items-center w-3/4 space-x-2">
          <div class="flex-grow">
            <FormInput :form="form" />
          </div>
          <div>
            <TimeSelect :form="form" />
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="custom_room_name" class="text-sm text-gray-800 font-normal"> Frequency </label>
        <div>
          <Frequency :form="form" />
        </div>
      </div>
      <div class="space-y-2">
        <label for="custom_room_name" class="text-sm text-gray-800 font-normal"> Reminder </label>
        <div>
          <YesNoToggle v-model="form.enable_reminder" label="Send Reminder" />
        </div>
        <p class="text-gray-500 text-sm">Members will be notified before the 1-on-1 starts.</p>
        <div class="flex items-center">
          <div class="border border-gray-500 rounded-l-md w-10 px-1 py-[6px] text-xs">Icon</div>
          <div class="">
            <input
              type="text"
              value="15"
              class="w-8 text-sm text-black px-1 py-0 border-x-0 outline-x-0 focus:outline-none appearance-none focus:appearance-none leading-[26px]"
            />
          </div>
          <div class="border border-gray-500 rounded-r-md text-xs text-gray-500 px-1 py-[6px]">
            minute(s) before
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import Frequency from './components/Frequency.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const frequency = [
  { name: 'Daily', value: 'day' },
  { name: 'Every Weekday', value: 'every-weekday' },
  { name: 'Weekly', value: 'week' },
  { name: 'Monthly', value: 'month' },
  { name: 'Yearly', value: 'year' }
]
</script>
