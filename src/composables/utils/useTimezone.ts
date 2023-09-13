import { authStore } from "@/stores/auth"

export default function useTimezone() {
  function getOrganizationTimezone(organization: any) {
    return organization.organization_profile?.timezone || 'Asia/Manila'
  }

  function getCurrentOrganizationTimezone() {
    return getOrganizationTimezone(authStore().currentOrganization)
  }

  return {
    getCurrentOrganizationTimezone
  }
}
