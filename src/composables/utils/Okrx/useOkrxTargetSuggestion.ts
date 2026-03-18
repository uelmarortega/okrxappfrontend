// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

const SUGGESTION_STORAGE_KEY = (okrx_id: number) => `okrx_target_suggestion_shown_${okrx_id}`

export default function useOkrxTargetSuggestion() {
  /**
   * Determines whether to show a suggestion to edit the target value if the current value is 50%+ above the target value.
   */
  function shouldShowSuggestEditTarget(okrx: Okrx): boolean {
    const allowedObjectives = [
      'Amplified Intelligence',
      'Commence Execution on >2 New Role-Based AI Agents to Support Work Delivery using the CommandRoom Agent Tracking per Month',
      'Record >2 "Deep Optimization" Process Improvement Project Ideas to the Backlog using the CommandRoom AI Agents with a Minimum Value Impact Level of >1.5k per Year'
    ]

    if (
      okrx.status !== Status.Active ||
      !allowedObjectives.includes(okrx.objective_statement) ||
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
