<template>
  <div>
    <h6 class="mb-4 font-normal text-gray-900 leading-normal">Report Overview</h6>
    <div class="space-y-4">
      <div class="space-y-2">
        <label for="retro_name" class="text-[.875rem] leading-normal text-gray-600 font-normal"> Retro Name </label>
        <FormInput :form="form" field="name" />
      </div>
      <div class="space-y-2">
        <label for="description" class="text-[.875rem] leading-normal text-gray-600 font-normal">
          Description (optional)
        </label>
        <Textarea :form="form" field="description" />
      </div>
      <div class="space-y-2">
        <div class="flex items-center space-x-2">
          <div class="w-2/5">
            <label for="start_date" class="text-[.875rem] leading-normal text-gray-600 font-normal"> Schedule </label>
            <div class="flex-grow">
              <FormInput :form="form" field="start_date" />
            </div>
          </div>
          <div>
            <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 font-normal"> Time Slot </label>
            <div class="flex-grow">
              <div class="flex items-center space-x-4">
                <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
                <div>
                  <p class="text-base text-gray-600 font-normal">(30 Minutes)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <label for="facilitator" class="text-[.875rem] leading-normal text-gray-600 font-normal">Facilitator</label>
        <FormInput :form="form" field="name" />
        <span class="text-gray-500 font-normal">You can add multiple entries</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
