import { authStore } from '@/stores/auth'
import { customEmojiStore } from '@/stores/emoji/custom_emoji'
import { organizationUserPresenceStore } from '@/stores/organization/organization_user_presence'

export default async (to: any, from: any, next: any) => {
  const auth_store = authStore()

  // @ts-ignore
  if (to.params.uuid && auth_store.check) {
    const auth = auth_store.user
    // @ts-ignore
    const organization = auth.organizations.find((i) => i.uuid == to.params.uuid)

    if (organization) {
      if (auth_store.current_organization_uuid != to.params.uuid) {
        auth_store.setCurrentOrganizationUuid(to.params.uuid)
        await auth_store.getUserRoles()
      }

      // subscribe to organization user presence
      organizationUserPresenceStore().subscribe(organization.organization_id)
      // get custom emojis
      customEmojiStore().get()

      next()
    } else {
      next({ name: 'organization_selection' })
    }
  } else {
    next()
  }
}
