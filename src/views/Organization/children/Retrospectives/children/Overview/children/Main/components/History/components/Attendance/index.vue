<template>
  <div>
    <Attendance
      class="mr-2 inline-block"
      :participant="participant"
      v-for="(participant, index) in participants"
      :key="index"
    />
    <div class="text-gray-400 capitalize dark:text-black-400" v-if="participants.length == 0">no attendees</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// relative components
import Attendance from './components/Attendance.vue'
import { sessionStore } from '@/stores/session/session'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// computed
const session = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == props.retrospective.retrospective_id &&
      i.sessionable_type == 'retrospective'
  )
)
const participants = computed(() => {
  if (session.value == null || session.value?.status == 'pending') {
    return retrospectiveUserStore().entries.filter(
      (i) => i.retrospective_id == props.retrospective.retrospective_id
    )
  }

  return sessionAttendanceStore().entries.filter(
    (i) => i.session_id === session.value?.session_id && i.role != 'observer'
  )
})
</script>
