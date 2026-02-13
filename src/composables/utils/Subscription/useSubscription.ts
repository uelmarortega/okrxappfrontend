// types
import Tier from '@/enum/modules/subscription/Tier'
import { subscriptionStore } from '@/stores/organization/subscription'

export default function useSubscription() {
  function hasSubscriptionTier(tier: Tier) {
    const subscription = subscriptionStore().subscription

    if (!subscription || subscription.status !== 'active') {
      return false
    }

    // Define tier hierarchy (higher index = higher tier)
    const tierHierarchy: Record<string, number> = {
      [Tier.Freemium]: 0,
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

  return {
    hasSubscriptionTier,
  }
}
