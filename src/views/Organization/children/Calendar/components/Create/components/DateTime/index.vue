<template>
  <div class="py-2">
    <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400"> Date and Time </label>
    <div class="flex">      
      <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyyy'" class="mr-2" isFormInput/>
      <TimeSelect v-model:start-time="form.start_time" v-model:end-time="form.end_time" />
    </div>
  </div>
</template>

<script setup lang="ts">
// common components
import TimeSelect from '@/components/atomic-design/molecules/TimeSelect.vue'
// import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
