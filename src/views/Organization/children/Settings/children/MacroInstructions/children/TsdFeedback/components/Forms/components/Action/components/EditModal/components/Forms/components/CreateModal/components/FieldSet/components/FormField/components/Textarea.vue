<template>
  <div>
    <label class="mb-2 block dark:text-black-400" for="">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <Textarea class="mb-1" rows="3" readonly :placeholder="field.placeholder" />
    <div v-if="field.description" class="text-gray-500 text-sm">
      {{ field.description }}
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

defineProps({
  field: {
    type: Object,
    required: true
  }
})
</script>
