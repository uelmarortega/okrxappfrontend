<template>
  <div class="py-2">
    <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400"> Date and Time </label>
    <div class="flex">
      <FormInput :form="form" field="start_date" type="date"
        class="mr-2 bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] dark:border-gray-600" />
      <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
    </div>
  </div>
</template>

<script setup lang="ts">
// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
