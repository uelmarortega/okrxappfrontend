<template>
  <div class="period-covered flex items-center">
    <FormInput inputClass="text-sm" :form="scope" field="start_date" type="date" />
    <div class="p-2">
      <Fa :icon="['fal', 'arrow-right']" />
    </div>
    <FormInput inputClass="text-sm" :form="scope" field="end_date" type="date" />
  </div>
</template>

<script setup lang="ts">

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  scope: {
    type: Object,
    required: true,
  }
})

</script>