<template>
  <div class="period-covered flex items-center">
    <DatePicker id="start_date" :form="scope" field="start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="text-sm" isFormInput/>
    <div class="p-2">
      <Fa :icon="['fal', 'arrow-right']" />
    </div>
    <DatePicker id="end_date" :form="scope" field="end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="text-sm" isFormInput/>
  </div>
</template>

<script setup lang="ts">

// common components
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

defineProps({
  scope: {
    type: Object,
    required: true,
  }
})

</script>