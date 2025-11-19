<template>
  <div class="flex justify-center items-center" v-if="session.status != 'pending'">
    <Fa :icon="['fas', 'user']" class="fa-md text-primary mr-2"
      v-if="sessionAttendances.length <= 1 && session.status != 'missed'" />
    <Fa :icon="['fas', 'user-slash']" class="fa-md text-primary mr-2" v-if="session.status == 'missed'" />
    <Fa :icon="['fas', 'users']" class="fa-md text-primary mr-2"
      v-if="sessionAttendances.length > 1 && session.status != 'missed'" />
    <Attendance class="mr-2 inline-block" :oneOnOneAttendance="attendance" v-for="attendance in sessionAttendances"
      :key="attendance.session_attendance_id" />
    <div class="text-danger capitalize" v-if="session.status == 'missed'">no attendees</div>
  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'


// relative components
import Attendance from './components/Attendance.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer' && i.is_present === true))

</script>