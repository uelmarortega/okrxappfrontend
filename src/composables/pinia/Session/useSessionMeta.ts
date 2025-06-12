import { computed, ref, watch, type Ref } from 'vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// types
import type { Session } from '@/types/Session/Session'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import useSessionMacroTrack from './useSessionMacroTrack'

export default function useSession(crud: any, session: Ref<Session | null>) {
  const localMeta = ref<any>()
  const use_session_macro_track = useSessionMacroTrack(crud, session)

  // computed
  const meta = computed<{ current_user_id: number; current_page: string, [x: string]: any }>(() => {
    if (
      !sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view &&
      session.value?.status === SessionStatus.InProgress
    ) {
      return session.value?.meta || localMeta.value
    } else {
      return localMeta.value
    }
  })

  // methods
  function setMeta(_meta: any) {
    if (_meta == null) {
      // set meta to null
      localMeta.value = null
    }

    if (
      !sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view &&
      session.value?.status === SessionStatus.InProgress
    ) {
      const form = new Form({
        meta: {
          ...meta.value,
          ..._meta
        }
      })
      crud.patch(session.value?.session_id, form, null, true)
    } else {
      localMeta.value = {
        ...localMeta.value,
        ..._meta
      }
    }

    if (_meta?.current_page) {
      use_session_macro_track.setMacro(_meta.current_page)
    }
  }
  function reset() {
    localMeta.value = null
  }
  watch(
    () => session.value?.status,
    () => {
      if (session.value?.meta) {
        localMeta.value = meta.value
      }
    },
    { immediate: true }
  )
  watch(
    () => sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view,
    () => {
      if (session.value?.meta) {
        localMeta.value = session.value?.meta
      }
    }
  )

  return {
    localMeta,
    meta,
    setMeta,
    reset,
    ...use_session_macro_track
  }
}
