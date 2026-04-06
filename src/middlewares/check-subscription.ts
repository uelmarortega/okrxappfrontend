import Cookies from 'js-cookie';

import { authStore } from '@/stores/auth'
import { subscriptionStore } from '@/stores/organization/subscription'

export default async (to: any, from: any, next: any) => {
  const organization = authStore().organizations.find((i: any) => i.uuid == to.params.uuid)

  if (!organization) {
    Cookies.set('isSwitchingOrganization', 'true')
    next({ name: 'organization_selection' })
    return
  }

  if (subscriptionStore().isGrantedFullAccess(organization)) {
    next()
    return
  }

  if (!subscriptionStore().subscription || subscriptionStore().subscription?.organization_id != organization?.go_team_id) {
    await subscriptionStore().fetch(organization)
  }

  if (!subscriptionStore().hasActiveSubscription) {
    next({ name: 'no-active-subscription', params: { uuid: to.params.uuid }, replace: true })
  }

  next()
}
