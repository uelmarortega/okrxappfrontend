<template>
  <div
    :id="id"
    ref="tooltipEl"
    role="tooltip"
    :data-tooltip-placement="placement"
    class="absolute z-10 px-3 invisible inline-block p text-sm font-medium transition-opacity duration-300 rounded-lg shadow-sm opacity-0 tooltip"
    :class="padding + theming"
  >
    <slot></slot>
    <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
</template>

<script setup>
import { onMounted, computed, ref, onBeforeUnmount } from 'vue'
import { initTooltips } from 'flowbite'

const props = defineProps({
  id: String,
  theme: {
    type: String,
    default: 'dark'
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

const tooltipEl = ref(null)
const tooltip = ref(null)

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
})

const theming = computed(() => {
  if (props.theme === 'light') {
    return ' text-gray-900 bg-white'
  } else if (props.theme === 'dark') {
    return ' text-white bg-gray-900'
  }
})

// function show() {
//   tooltip.value.show()
// }

// function hide() {
//   tooltip.value.hide()
// }

onMounted(() => {
  // initTooltips()
  // tooltip.value = new Tooltip(tooltipEl.value)
})
onBeforeUnmount(() => {
  // hide()
})

defineExpose({
  // show,
  // hide
})
</script>
