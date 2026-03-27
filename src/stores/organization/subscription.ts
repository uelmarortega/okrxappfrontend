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

  return {
    subscription,
    organizationSubscription,
    hasActiveSubscription,
    fetch
  }
})
