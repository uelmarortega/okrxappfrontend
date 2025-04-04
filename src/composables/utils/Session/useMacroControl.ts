import { computed, watch, onMounted, nextTick } from 'vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// types
import SessionStatus from '@/enum/modules/session/SessionStatus'
import { sessionStore } from '@/stores/session/session'
import { useRoute, useRouter } from 'vue-router'

export default function useMacroControl() {
  // state
  const route = useRoute()
  const router = useRouter()

  // computed
  const currentPage = computed(() => sessionStore().meta?.current_page)
  const authSessionAttendance = computed(() => sessionAttendanceStore().authSessionAttendance)
  const isInControlView = computed(() => authSessionAttendance.value?.meta?.is_in_control_view)
  const currentSession = computed(() => sessionStore().currentSession)
  const currentSessionStatus = computed(() => currentSession.value?.status)
  const sessionCurrentPage = computed(() => currentSession.value?.meta?.current_page)

  // methods
  function updateCurrentPage(route_name: any) {
    sessionStore().setMeta({ current_page: route_name })
  }
  function getClass(route_name: any) {
    if (currentSessionStatus.value == SessionStatus.InProgress) {
      if (isInControlView.value && currentPage.value?.indexOf(route_name) > -1) {
        return 'bg-orange-200 text-primary dark:text-white dark:bg-black-600'
      } else if ((sessionCurrentPage.value || '').indexOf(route_name) > -1) {
        return 'bg-blue-100 text-primary dark:text-white'
      }
    } else if ((route.name?.toString() || '').indexOf(route_name) > -1) {
      return 'bg-blue-100 text-primary dark:text-white dark:bg-black-600'
    }
  }

  onMounted(() => {
    if (!currentPage.value) {
      updateCurrentPage(route.name)
    }
  })

  watch(
    () => currentSession.value?.meta?.current_page,
    () => {
      if (route.name != currentPage.value) {
        router.push({ name: currentPage.value })
      }
    }
  )
  watch(
    () => isInControlView.value,
    () => {
      nextTick(() => {
        if (route.name != sessionStore().meta?.current_page) {
          router.push({ name: sessionStore().meta?.current_page })
        }
      })
    }
  )

  return {
    updateCurrentPage,
    getClass
  }
}
