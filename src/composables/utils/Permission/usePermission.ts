import Permissions from "@/configs/Role/Permissions";
import { authStore } from "@/stores/auth";

export default function usePermission() {
  function getEnabledPermissions() {
    return Permissions.filter((permission) => {
      if (!authStore().isCurrentOrganizationGoTeam) {
        switch (permission.name) {
          case 'WIN:WIN Reports':
          case 'Goal Canvas':
          case 'Team Members':
          case 'Huddle Reports':
          case '1:1 Meeting Reports':
          case 'Win:Win Reports':
          case 'Login Reports':
          case 'Retrospective Reports':
          case 'Scoreboard Activity Reports':
            return false
          default:
            return true
        }
      }

      return true
    })
  }

  return {
    getEnabledPermissions
  }
}