import usePermission from "@/composables/usePermission";
import RetrospectiveUserRole from "@/enum/modules/retrospective_user/RetrospectiveUserRole";
import { authStore } from "@/stores/auth";
import { retrospectiveUserStore } from "@/stores/retrospective/retrospective_user";
import type { Retrospective } from "@/types/Retrospective/Retrospective";

export default function useRetrospective() {
  function getAuthRetrospectiveUser(retrospective_id: number) {
    return retrospectiveUserStore().entries.find(i => i.user_id === authStore().user?.user_id && i.retrospective_id === retrospective_id)
  }

  function checkIfAuthCanStartSession(retrospective_id: number) {
    const auth_retrospective_user = getAuthRetrospectiveUser(retrospective_id)

    return auth_retrospective_user?.role === RetrospectiveUserRole.Facilitator
  }

  function checkIfAuthCanView(retrospective: Retrospective) {
    const auth_retrospective_user = getAuthRetrospectiveUser(retrospective.retrospective_id)

    return auth_retrospective_user || usePermission().hasPermission('Retrospectives.view-all') || retrospective.created_by === authStore().user?.user_id
  }

  function checkIfAuthCanEdit(retrospective: Retrospective) {
    const auth_retrospective_user = getAuthRetrospectiveUser(retrospective.retrospective_id)

    return (
      ((auth_retrospective_user?.role === RetrospectiveUserRole.Facilitator ||
      retrospective.created_by == authStore().user?.user_id) &&
        usePermission().hasPermission('Retrospectives.update-own')) ||
      usePermission().hasPermission('Retrospectives.update-all')
    )
  }

  function checkIfAuthCanDelete(retrospective: Retrospective) {
    const auth_retrospective_user = getAuthRetrospectiveUser(retrospective.retrospective_id)

    return (
      ((auth_retrospective_user?.role === RetrospectiveUserRole.Facilitator ||
      retrospective.created_by == authStore().user?.user_id) &&
        usePermission().hasPermission('Retrospectives.update-own')) ||
      usePermission().hasPermission('Retrospectives.update-all')
    )
  }

  return {
    checkIfAuthCanStartSession,
    checkIfAuthCanView,
    getAuthRetrospectiveUser,
    checkIfAuthCanEdit,
    checkIfAuthCanDelete
  }
}
