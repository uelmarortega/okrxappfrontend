import usePermission from '@/composables/usePermission'
import HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'
import { authStore } from '@/stores/auth'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import type { Huddle } from '@/types/Huddle/Huddle'

export default function useHuddle() {
  function getAuthHuddleUser(huddle_id: number) {
    return huddleUserStore().entries.find(
      (i) => i.user_id === authStore().user?.user_id && i.huddle_id === huddle_id
    )
  }

  function checkIfAuthCanStartSession(huddle_id: number) {
    const auth_huddle_user = getAuthHuddleUser(huddle_id)

    return (
      auth_huddle_user?.role === HuddleUserRole.Leader ||
      auth_huddle_user?.role === HuddleUserRole.SecondaryLeader
    )
  }

  function checkIfAuthCanEditHuddle(huddle: Huddle) {
    const auth_huddle_user = getAuthHuddleUser(huddle.huddle_id)

    return (
      auth_huddle_user?.role === HuddleUserRole.Leader ||
      auth_huddle_user?.role === HuddleUserRole.SecondaryLeader ||
      usePermission().hasPermission('Huddles.update-all') ||
      (huddle.created_by == authStore().user?.user_id &&
        usePermission().hasPermission('Huddles.update-own'))
    )
  }

  function checkIfAuthCanView(huddle: Huddle) {
    const auth_huddle_user = getAuthHuddleUser(huddle.huddle_id)

    return auth_huddle_user || usePermission().hasPermission('Huddles.view-all') || huddle.created_by === authStore().user?.user_id
  }

  return {
    checkIfAuthCanStartSession,
    checkIfAuthCanEditHuddle,
    checkIfAuthCanView,
    getAuthHuddleUser
  }
}
