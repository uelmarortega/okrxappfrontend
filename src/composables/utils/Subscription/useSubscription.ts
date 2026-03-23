// types
import Model from '@/enum/modules/Model'
import Tier from '@/enum/modules/subscription/Tier'
import { authStore } from '@/stores/auth'
import { subscriptionStore } from '@/stores/organization/subscription'

export default function useSubscription() {
  function hasSubscriptionTier(tier: Tier) {
    const subscription = subscriptionStore().subscription

    if (authStore().isCurrentOrganizationGoTeam) {
      return true
    }

    if (!subscription || subscription.status !== 'active') {
      return false
    }

    // Define tier hierarchy (higher index = higher tier)
    const tierHierarchy: Record<string, number> = {
      [Tier.FreeTrial]: 0,
      [Tier.Basic]: 1,
      [Tier.Essential]: 2,
      [Tier.Advanced]: 3,
      [Tier.Enterprise]: 4,
    }

    console.log(tier)
    console.log(subscription.tier_key)

    const subscriptionTierKey = subscription.tier_key
    const requestedTierKey = tier

    // Check if subscription tier is equal to or higher than requested tier
    const subscriptionLevel = tierHierarchy[subscriptionTierKey] ?? -1
    const requestedLevel = tierHierarchy[requestedTierKey] ?? -1

    return subscriptionLevel >= requestedLevel
  }

  function hasEnoughAICredits(feature: string) {
    if (authStore().isCurrentOrganizationGoTeam) {
      return true
    }

    const subscription = subscriptionStore().subscription
    const credits = subscription?.consumables[0]?.total_balance || 0
    const consumption = getOneOnOneAICreditsConsumption()

    if (consumption == 0) {
      return false
    }

    switch (feature) {
      case Model.OneOnOne:
        return credits >= consumption
    }

    return false
  }

  function getOneOnOneAICreditsConsumption() {
    const subscription = subscriptionStore().subscription

    switch (subscription?.tier_key) {
      case Tier.Essential:
        return 5
      case Tier.Advanced:
        return 6
      case Tier.Enterprise:
        return 8
    }

    return 0
  }

  function redirectToTopUp() {
    window.location.href = subscriptionStore().subscription?.credit_billing_url || ''
  }

  return {
    hasSubscriptionTier,
    hasEnoughAICredits,
    redirectToTopUp
  }
}
