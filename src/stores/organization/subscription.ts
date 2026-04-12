import axios from 'axios'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { authStore } from '../auth'
import type { Organization } from '@/types/Organization/Organization'
import type { Subscription } from '@/types/Subscription/Subscription'

export const subscriptionStore = defineStore('subscription', () => {
  const subscription = ref<Subscription | null>(null)

  const organizationSubscription = computed(() => {
    if (subscription.value?.organization_id == authStore().currentOrganization?.go_team_id) {
      return subscription.value
    }
    return
  })

  const hasActiveSubscription = computed(() => subscription.value?.status == 'active')

  function fetch(organization: Organization) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/organizations/${organization.organization_id}/subscription`)
      .then(({ data }: any) => {
        subscription.value = data
        resolve(data)
      })
      .catch((err) => {
        reject(err)
      })
    })
  }

  function isGrantedFullAccess(organization: Organization | null = null) {
    const _organization = organization || authStore().currentOrganization
    
    /**
     * GoTeam Client Organization will have full access to the platform.
     * In addition, organization created before 27th March 2026 will have full access to the platform.
     * This is to allow them to be informed before we enforce the new subscription policy.
     * But for new Organizations moving forward, they will be required to have a subscription.
     */

    return _organization?.organization_id == authStore().goTeamOrganizationId || _organization.created_at < '2026-03-27'
  }

  return {
    subscription,
    organizationSubscription,
    hasActiveSubscription,
    fetch,
    isGrantedFullAccess
  }
})
