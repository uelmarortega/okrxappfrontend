<template>
  <div>
    <label class="block mb-3 dark:text-black-400" for="">
      {{ field.label }}
      <span v-if="field.is_required" class="text-danger">*</span>
    </label>
    <div class="p-2 bg-gray-100 rounded border dark:bg-black-600 dark:border-gray-600">
      <RadioGroup v-model="model" disabled :options="options" name="radio-options" />
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import { ref } from 'vue'

defineProps({
  field: {
    type: Object,
    required: true
  }
})

// state
const model = ref(false)

const options = [
  { text: 'Yes', value: 'yes' },
  { text: 'No', value: 'no' }
]
</script>
