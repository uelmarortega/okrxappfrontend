import { authStore } from "@/stores/auth";
import { oneOnOneUserStore } from "@/stores/one_on_one/one_on_one_user";
import OneOnOneUserRole from "@/enum/modules/one_on_one/OneOnOneUserRole";
import type { OneOnOne } from "@/types/OneOnOne/OneOnOne";
import usePermission from "@/composables/usePermission";

export default function useOneOnOne() {
  function getAuthOneOnOneUser(one_on_one_id: number) {
    return oneOnOneUserStore().entries.find(i => i.user_id === authStore().user?.user_id && i.one_on_one_id === one_on_one_id)
  }

  function checkIfAuthCanStartSession(one_on_one_id: number) {
    const auth_one_on_one_user = getAuthOneOnOneUser(one_on_one_id)

    return auth_one_on_one_user?.role === OneOnOneUserRole.Leader
  }

  function checkIfAuthCanView(one_on_one: OneOnOne) {
    const auth_huddle_user = getAuthOneOnOneUser(one_on_one.one_on_one_id)

    return auth_huddle_user || usePermission().hasPermission('1:1 Meetings.view-all') || one_on_one.created_by === authStore().user?.user_id
  }

  return {
    checkIfAuthCanStartSession,
    checkIfAuthCanView,
    getAuthOneOnOneUser
  }
}
