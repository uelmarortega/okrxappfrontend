<template>
  <div ref="day" :class="dayClass">
    <DetailsPopover :day="day" v-if="day.one_on_one_session">
      {{ day.date.getDate() }}
    </DetailsPopover>
    <div v-else>
      {{ day.date.getDate() }}
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative
import DetailsPopover from './DetailsPopover.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  }
})

const popper = ref<InstanceType<typeof Popper>>()

const participants = computed(() => props.day.one_on_one_session?.attendances.map(i => i.user))
const dayClass = computed(() => {
  switch (props.day.one_on_one_session?.status) {
    case 'in-progress':
      return 'bg-warning-200 text-blue-800'
    case 'completed':
      return 'bg-green-200 text-success-800'
    case 'missed':
      return 'bg-red-200 text-danger-800'
    default:
      return ''
  }
})

const duration = computed(() => useDateFormatter().humanReadableTimeString(props.day.one_on_one_session?.duration || 0) * 1000)
</script>