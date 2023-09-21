<template>
  <div>
    <label for="selects" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">{{
      title
    }}</label>
    <select
      id="selects"
      class="select-icon pl-[0.75rem] pr-[1.75rem] bg-white border border-gray-400 text-gray-900 text-base rounded-[0.35rem] focus:ring-blue-200 focus:ring-[3px] focus:ring-offset-0 focus:border-blue-500 w-full"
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
    return 'py-[0.375rem]'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
})

function select(newValue) {
  emits('update:modelValue', newValue)
}
</script>

<style scoped>
.select-icon {
  background: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E")
    no-repeat right 0.75rem center/8px 10px;
}
</style>
