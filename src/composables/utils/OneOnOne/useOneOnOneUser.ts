import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

export default function useOneOnOneUser() {
  function getLeader(one_on_one_id: number) {
    return oneOnOneUserStore().entries.find(
      (i) => i.role === OneOnOneUserRole.Leader && i.one_on_one_id === one_on_one_id
    )
  }

  function getTeamMember(one_on_one_id: number) {
    return oneOnOneUserStore().entries.find(
      (i) => i.role === OneOnOneUserRole.Member && i.one_on_one_id === one_on_one_id
    )
  }

  return {
    getLeader,
    getTeamMember
  }
}
