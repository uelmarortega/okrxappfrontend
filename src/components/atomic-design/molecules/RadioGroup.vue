<template>
  <div class="flex items-center space-x-0.5" v-for="(option, index) in options" :key="index">
    <Radio
      :name="name"
      :value="option.value"
      :checked="modelValue === option.value"
      @change="$emit('update:modelValue', option.value)"
    >
      <span class="px-1 inline-block" v-if="option.icon">
        <slot></slot>
      </span>
      {{ option.text }}
    </Radio>
  </div>
</template>

<script setup>
import Radio from '@/components/atomic-design/atoms/Radio.vue'

const props = defineProps({
  modelValue: {
    type: [String, Boolean],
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
