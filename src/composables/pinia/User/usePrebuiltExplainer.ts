import { computed } from 'vue'

// stores
import { prebuiltExplainerStore } from '@/stores/user_prebuilt_explainer'

// types
import type PrebuiltExplainerType from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

export default function usePrebuiltExplainer(type_of_explainer: PrebuiltExplainerType) {
  const store = prebuiltExplainerStore()

  const status = computed(() => store.getStatus(type_of_explainer))
  const isLoading = computed(() => store.isLoading(type_of_explainer))
  const seen = computed(() => status.value?.seen ?? false)
  const isNavigated = computed(() => status.value?.is_navigated ?? false)

  async function fetchStatus() {
    return store.fetchStatus(type_of_explainer)
  }

  async function markSeen(is_navigated: boolean) {
    return store.markSeen({
      type_of_explainer,
      is_navigated,
    })
  }

  return {
    status,
    seen,
    isLoading,
    isNavigated,
    fetchStatus,
    markSeen,
  }
}
