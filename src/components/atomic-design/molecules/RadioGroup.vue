<template>
  <div class="flex space-x-0.5" v-for="(option, index) in options" :key="index">
    <Radio
      :name="name"
      :value="option.value"
      :checked="modelValue === option.value"
      @change="$emit('update:modelValue', option.value)"
    >
      <label>{{ option.text }}</label>
    </Radio>
  </div>
</template>

<script setup>
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  options: {
    type: Array,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  }
})
</script>
