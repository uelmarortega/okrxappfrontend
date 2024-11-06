<template>
  <div>
    <div v-if="session && session.status != 'pending'">
      <Attendance
        class="mr-2 inline-block"
        :attendance="attendance"
        v-for="attendance in sessionAttendances"
        :key="attendance.session_attendance_id"
      />
      <div class="text-danger capitalize" v-if="session.status == 'missed'">no attendees</div>
    </div>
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
const sessionAttendances = computed(() =>
  sessionAttendanceStore().entries.filter(
    (i) => i.session_id === session.value?.session_id && i.role != 'observer'
  )
)
</script>
