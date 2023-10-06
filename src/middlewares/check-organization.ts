import { authStore } from '@/stores/auth'

export default async (to, from, next) => {
  const auth_store = authStore()

  if (to.params.uuid && auth_store.check) {
    const auth = auth_store.user
    const organization = auth.organizations.find((i) => i.uuid == to.params.uuid)

    if (organization) {
      if (auth_store.current_organization_uuid != to.params.uuid) {
        auth_store.setCurrentOrganizationUuid(to.params.uuid)
        await auth_store.getUserRoles()
      }
      next()
    } else {
      next({ name: 'organization_selection' })
    }
  } else {
    next()
  }
}
