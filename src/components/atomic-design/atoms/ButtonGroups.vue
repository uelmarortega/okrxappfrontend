<template>
  <div class="flex items-center bg-gray-200 border-2 border-gray-200 rounded">
    <button
      v-for="(option, index) in options"
      :key="index"
      :class="[{ 'bg-white text-primary': modelValue === option.value }, height]"
      class="px-2 h-full text-sm text-gray-700 rounded w-full whitespace-nowrap transition-colors"
      @click="select(option.value)"
    >
      <slot name="button" v-bind="option">{{ option.label }}</slot>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  }
})

const emits = defineEmits(['update:modelValue'])

const height = computed(() => {
  if (props.size === 'sm') {
    return '!min-h-[28px]'
  } else if (props.size === 'md') {
    return '!min-h-[34px]'
  } else if (props.size === 'lg') {
    return '!min-h-[36px]'
  }
  return
})

function select(newValue) {
  emits('update:modelValue', newValue)
}
</script>
