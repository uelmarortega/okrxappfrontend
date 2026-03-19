// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// stores
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

const SUGGESTION_STORAGE_KEY = (okrx_id: number) => `okrx_target_suggestion_shown_${okrx_id}`

export default function useOkrxTargetSuggestion() {
  /**
   * Determines whether to show a suggestion to edit the target value if the current value is 50%+ above the target value.
   */
  function shouldShowSuggestEditTarget(okrx: Okrx): boolean {
    if (
      okrx.status !== Status.Active ||
      !okrxIntegrationStore().isAlreadyIntegrated(okrx.okrx_id) ||
      okrx.target_value <= 0 ||
      okrx.current_value < okrx.target_value * 1.5
    ) {
      return false
    }

    return localStorage.getItem(SUGGESTION_STORAGE_KEY(okrx.okrx_id)) !== 'true'
  }

  function markSuggestionShown(okrx_id: number): void {
    localStorage.setItem(SUGGESTION_STORAGE_KEY(okrx_id), 'true')
  }

  return { shouldShowSuggestEditTarget, markSuggestionShown }
}
