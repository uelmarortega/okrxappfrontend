import DefaultRole from "@/enum/modules/role/DefaultRole"
import type { Role } from "@/types/User/Role/Role"

export default function useRole() {
  function checkIfDefaultMemberRole(role: Role) {
    return role.name === DefaultRole.Member && role.is_system_generated
  }

  return {
    checkIfDefaultMemberRole,
  }
}
