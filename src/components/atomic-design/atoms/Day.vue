<template>
  <div>
    <div
      :id="day.name"
      class="text-sm font-bold flex items-center justify-center rounded-full w-7 h-7 relative cursor-pointer select-none"
      :class="[isActive ? activeClass : inActiveClass]"
    >
      {{ day.alias }}
    </div>
    <Tooltip ref="tooltip" placement="top" :triggerElId="day.name" size="sm" class="w-min">
      <span class="capitalize">{{ day.name }}</span>
    </Tooltip>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean,
    default: false
  }
})

const activeClass = computed(() => {
  if (props.readOnly) {
    return 'text-blue-500 border border-blue-500'
  } else {
    return 'text-white bg-primary'
  }
})
const inActiveClass = computed(() => {
  if (props.readOnly) {
    return 'text-[#D9DDE1] border border-[#D9DDE1]'
  } else {
    return 'text-gray-700 border border-[#c5c5c5]'
  }
})
</script>
