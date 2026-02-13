import { authStore } from '@/stores/auth'
import { subscriptionStore } from '@/stores/organization/subscription'

export default async (to: any, from: any, next: any) => {
  const organization = authStore().organizations.find((i: any) => i.uuid == to.params.uuid)
  if (!subscriptionStore().subscription || subscriptionStore().subscription?.organization_id != organization?.go_team_id) {
    await subscriptionStore().fetch(organization)
  }

  if (subscriptionStore().subscription?.status != 'active') {
    next({ name: 'no-active-subscription', replace: true })
  }

  next()
}
