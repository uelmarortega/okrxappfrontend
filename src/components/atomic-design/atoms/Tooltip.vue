<template>
  <div
    ref="targetEl"
    role="tooltip"
    class="absolute z-20 px-3 invisible inline-block p text-sm font-medium transition-opacity duration-300 rounded-lg shadow-sm opacity-0 tooltip"
    :class="padding + theming"
  >
    <slot></slot>
    <div class="tooltip-arrow" data-popper-arrow></div>
  </div>
</template>

<script setup lang="ts">
import { Tooltip } from 'flowbite'
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  triggerElId: {
    required: true
  },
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

// set the tooltip content element
const targetEl = ref(null)

// computed
const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }

  return 'p-3'
})

const theming = computed(() => {
  if (props.theme === 'light') {
    return ' text-gray-900 bg-white'
  } else if (props.theme === 'dark') {
    return ' text-white bg-gray-900'
  }
  return
})

// options with default values
let options: any

/*
 * targetEl: required
 * triggerEl: required
 * options: optional
 */
const tooltip: any = ref(null)

function show() {
  tooltip.value.show()
}

function hide() {
  tooltip.value.hide()
}

onMounted(() => {
  // initTooltips()
  tooltip.value = new Tooltip(
    targetEl.value,
    document.getElementById(props.triggerElId + ''),
    options
  )

  options = {
    placement: props.placement,
    triggerType: 'hover',
    onHide: () => {
      // console.log('tooltip is shown');
    },
    onShow: () => {
      // console.log('tooltip is hidden');
    },
    onToggle: () => {
      // console.log('tooltip is toggled');
    }
  }
})

defineExpose({
  show,
  hide
})
</script>
