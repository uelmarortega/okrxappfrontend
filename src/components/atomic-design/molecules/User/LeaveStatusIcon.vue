<template>
  <img
      :id="`${leave.user_id}-leave`"
      class="rounded-full h-4"
      :src="leaveIcon"
      v-tippy="{ content: tooltip, placement: 'top' }"
    />
</template>
<script setup lang="ts">
//utils
import { computed, type PropType } from 'vue';

//type
import type { UserLeave } from '@/types/User/UserLeave'

const props = defineProps({
  leave: {
    type: Object as PropType<UserLeave>,
    required: true
  }
})

const tooltip = () => {
  if (props.leave.type === 'sick') {
    return 'Sick Leave'
  }

  if (props.leave.type === 'vacation') {
    return 'Vacation Leave'
  }
}

const leaveIcon = computed(() => {
  if (props.leave.type === 'sick') {
    return '/images/leaves/sick.png'
  }

  if (props.leave.type === 'vacation') {
    return '/images/leaves/vacation.png'
  }

  return ''
})
</script>