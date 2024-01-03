<template>
  <button
    @click="toggleControlView"
    v-tippy="{ content: isActive ? 'Exit Control View' : 'Control View' }"
    class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
  >
    <ControlIcon :class="isActive ? 'success' : ''" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// common components
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'

// computed
const sessionAttendance = computed(() => sessionAttendanceStore().authSessionAttendance)
const isActive = computed(() => sessionAttendance.value?.meta?.is_in_control_view || false)

// methods
function toggleControlView() {
  const form = new Form({
    meta: {
      is_in_control_view: !isActive.value
    }
  })
  sessionAttendanceStore().patch(
    sessionAttendance.value?.session_attendance_id || 0,
    form,
    null,
    true
  )
}
</script>
