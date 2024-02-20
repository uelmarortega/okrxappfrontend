<template>
  <img
      :id="`${leave_type}-leave`"
      class="rounded-full h-4"
      :src="leaveIcon"
      v-tippy="{ content: tooltip, placement: 'top' }"
    />
</template>
<script setup lang="ts">
//utils
import { computed } from 'vue';

const props = defineProps({
  leave_type: {
    type: String ,
    required: true
  }
})

const tooltip = () => {
  if (props.leave_type === 'sick') {
    return 'Sick Leave'
  }

  if (props.leave_type === 'vacation') {
    return 'Vacation Leave'
  }
}

const leaveIcon = computed(() => {
  if (props.leave_type === 'sick') {
    return '/images/leaves/sick.png'
  }

  if (props.leave_type === 'vacation') {
    return '/images/leaves/vacation.png'
  }

  return ''
})
</script>