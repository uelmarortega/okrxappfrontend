<template>
  <div>
    <label for="selects" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">{{
      title
    }}</label>
    <select
      id="selects"
      class="bg-gray-50 border border-gray-300 text-gray-900 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full"
      :class="padding"
    >
      <option
        v-for="(option, index) in options"
        :key="index"
        :class="[{ 'bg-white text-primary': modelValue === option.value }]"
        @click="select(option.value)"
      >
        <slot name="selects" v-bind="option">{{ option.label }}</slot>
      </option>
    </select>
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
  },
  title: String
})

const emits = defineEmits(['update:modelValue'])

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
})

function select(newValue) {
  emits('update:modelValue', newValue)
}
</script>
