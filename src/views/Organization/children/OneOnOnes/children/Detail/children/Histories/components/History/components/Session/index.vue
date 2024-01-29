<template>
  <div>
    <RouterLink target="_blank" :to="sessionRedirect" class="border-b mb-3 flex items-center p-2">
      <div>
        <div class="text-primary">
          {{ formattedDate }}
        </div>
        <div class="text-gray-500 text-sm">
          <div v-for="duration in milliDuration" v-tippy="'Duration'">{{
            useDateFormatter().humanReadableTimeStringV2(duration.time_run_in_milliseconds, "--") }}</div>
        </div>
      </div>
      <div class="ml-auto">
        <Attendance class="mr-2 inline-block" :oneOnOneAttendance="attendance" v-for="attendance in sessionAttendances"
          :key="attendance.session_attendance_id" />
      </div>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { parseISO, format } from 'date-fns'

// types
import type { Session } from '@/types/Session/Session'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { timerStore } from '@/stores/timer';

// relative components
import Attendance from './components/Attendance.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const formattedDate = computed(() =>
  format(parseISO(props.session.started_at || props.session.session_date), 'hh:mm a, cccc, LLL do, yyyy')
)

// @ts-ignore
const milliDuration = computed(() => props.session?.timers.filter(i => i.timerable_id === props.session.session_id))
const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.session_id === props.session.session_id && i.role != 'observer'))

const sessionRedirect = computed(() => {
  return { name: 'one_on_one', params: { one_on_one_id: props.session.sessionable_id }, query: { session_date: props.session.session_date } }
})

</script>
