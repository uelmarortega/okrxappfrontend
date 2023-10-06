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
      class="bg-gray-50 border border-gray-300 text-gray-900 text-base focus:ring-blue-500 focus:border-blue-500 block w-full"
      :class="padding + rounded"
      v-model="selected"
      @change="handleUpdate"
    >
      <option
        v-for="(option, index) in options"
        :key="index"
        :class="[{ 'bg-white text-primary': modelValue === option.value }]"
        :value="option.value"
      >
        <slot name="selects" v-bind="option">{{ option.label }}</slot>
      </option>
    </select>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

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
  title: String,
  hasAppended: Boolean
})

const emits = defineEmits(['update:modelValue'])

const selected = ref(null)
const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
})

const rounded = computed(() => {
  if (props.hasAppended) {
    return ' rounded-l-md'
  } else {
    return ' rounded-lg'
  }
})

function handleUpdate() {
  emits('update:modelValue', selected.value)
}
</script>
