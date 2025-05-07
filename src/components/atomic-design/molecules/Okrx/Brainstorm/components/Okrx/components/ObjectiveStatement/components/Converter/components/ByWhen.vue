<template>
  <div class="grid grid-cols-5 gap-4">
    <div class="col-span-1 py-3 dark:text-black-400">By When</div>
    <div class="col-span-4">
      <div class="flex w-[300px]">
        <!-- @vue-ignore -->
        <Radio v-model="form.is_target_date_range" :value="false" label="Single target date" />
        <!-- @vue-ignore -->
        <Radio v-model="form.is_target_date_range" :value="true" label="Range target value" />
      </div>
      <div class="flex space-x-3">
        <div v-if="form.is_target_date_range == 1" class="flex col-span-3 items-center">
          <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="text-sm" isFormInput/>
          <div class="ml-2">To</div>
        </div>
        <div class="col-span-3">
          <DatePicker id="end_date" :form="form" field="end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="text-sm" isFormInput/>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Radio } from 'flowbite-vue'

// common components
// import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import { onMounted } from 'vue';
import { format } from 'date-fns';
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

onMounted(() => {
  if (!props.form.start_date) {
    props.form.start_date = format(new Date(), 'yyyy-MM-dd')
  }
})
</script>
