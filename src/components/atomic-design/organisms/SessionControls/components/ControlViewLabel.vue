<template>
  <div v-if="isInControlView" class="text-warning flex mb-2">
    <div>
      <Fa :icon="['fal', 'thumbtack']" class="mr-2" />
    </div>
    <div>
      You are currently in control view. <br />
      <span @click="stopControlView" class="font-bold cursor-pointer"> Click here to stop. </span>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// computed
const authSessionAttendance = computed(() => sessionAttendanceStore().authSessionAttendance)
const isInControlView = computed(() => authSessionAttendance.value?.meta?.is_in_control_view)

// functions
function stopControlView() {
  const form = new Form({
    meta: {
      ...(authSessionAttendance.value?.meta || {}),
      is_in_control_view: false
    }
  })
  sessionAttendanceStore().patch(
    authSessionAttendance.value?.session_attendance_id || 0,
    form,
    null,
    true
  )
}
</script>
