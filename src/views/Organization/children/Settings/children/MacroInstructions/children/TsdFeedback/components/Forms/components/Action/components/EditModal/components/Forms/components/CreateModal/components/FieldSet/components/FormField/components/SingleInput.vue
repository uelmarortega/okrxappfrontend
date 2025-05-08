<template>
  <div>
    <label class="mb-2 block dark:text-black-400">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>

    <Input readonly :placeholder="field.placeholder" />
    <div v-if="field.description" class="text-gray-500 text-sm dark:text-black-400">
      {{ field.description }}
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

defineProps({
  field: {
    type: Object,
    required: true
  }
})
</script>
