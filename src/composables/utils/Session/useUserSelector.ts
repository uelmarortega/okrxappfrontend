import { computed } from 'vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { sessionStore } from '@/stores/session/session'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

export default function useUserSelector(user_id: number) {
  const isSelected = computed(() => {
    return (
      user_id ===
      (sessionStore().currentSession?.status == SessionStatus.InProgress
        ? sessionStore().currentSession?.meta?.current_user_id
        : sessionStore().meta?.current_user_id)
    )
  })
  const isSelectedInControlView = computed(() => {
    return (
      user_id === sessionStore().localMeta?.current_user_id &&
      sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view
    )
  })
  const sessionAttendance = computed(() => sessionAttendanceStore().getSessionAttendance(user_id))
  const inControlView = computed(() => sessionAttendance.value?.meta?.is_in_control_view || false)

  // methods
  function selectUser(set = false) {
    if (sessionStore().meta?.current_user_id !== user_id) {
      sessionStore().setMeta({
        current_user_id: user_id
      })
    } else if (!set) {
      sessionStore().setMeta({
        current_user_id: null
      })
    }
  }

  return {
    isSelected,
    isSelectedInControlView,
    selectUser,
    inControlView
  }
}
