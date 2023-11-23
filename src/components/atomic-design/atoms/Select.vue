<template>
  <div>
    <label
      for="selects"
      class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      v-if="title"
      >{{ title }}</label
    >
    <select
      id="selects"
      class="disabled:text-gray-700 disabled:bg-gray-200 select-icon border border-gray-300 text-gray-900 text-base block w-full no-focus-visible focus:ring-2 focus:ring-blue-300 "
      :class="padding + rounded"
      @change="handleUpdate"
      :disabled="disabled"
    >
      <option
        v-for="(option, index) in options"
        :key="index"
        :class="[{ 'bg-white text-primary': modelValue === option.value }]"
        :value="option.value"
        :selected="option.value === modelValue"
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
    type: [String, Number],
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
  title: String,
  hasAppended: Boolean,
  disabled: Boolean
})

const emits = defineEmits(['update:modelValue', 'change'])

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-[0.375rem]'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
  return
})

const rounded = computed(() => {
  if (props.hasAppended) {
    return ' rounded-l-md'
  } else {
    return ' rounded-lg no-focus'
  }
})

function handleUpdate(event) {
  emits('change')
  emits('update:modelValue', event.target.value)
}
</script>

<style type="scss" scoped>
.select-icon {
  background: #fff
    url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E")
    no-repeat right 0.75rem center/8px 10px;
}

.no-focus-visible:focus-visible {
  outline: none !important;
}
</style>
