<template>
  <div
    data-popover
    :id="id"
    role="tooltip"
    :data-popover-placement="placement"
    class="absolute z-10 px-3 invisible inline-block w-64 text-sm rounded-md transition-opacity duration-300 border border-gray-200 rounded-lg shadow-sm opacity-0 dark:border-gray-600"
    :class="padding + theming"
  >
    <slot></slot>
    <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { onMounted } from 'vue'
import { initPopovers } from 'flowbite'

const props = defineProps({
  id: String,
  theme: {
    type: String,
    default: 'light'
  },
  placement: {
    type: String,
    default: 'top'
  },
  size: {
    type: String,
    default: 'md'
  }
})

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
  return
})

const theming = computed(() => {
  if (props.theme === 'light') {
    return ' text-gray-900 bg-white'
  } else if (props.theme === 'dark') {
    return ' text-white bg-gray-900'
  }
  return
})

onMounted(() => {
  initPopovers()
})
</script>
