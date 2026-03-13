import { computed, nextTick, ref, type Ref } from 'vue'
import { driver, type Driver, type DriveStep } from 'driver.js'
import 'driver.js/dist/driver.css'
import { authStore } from '@/stores/auth'
import usePrebuiltExplainer from '@/composables/pinia/User/usePrebuiltExplainer'
import type PrebuiltExplainerType from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

export type PreBuiltExplainerModuleKey = PrebuiltExplainerType

export interface UseDriverPreBuiltExplainerOptions {
  /** Unique key for this explainer (e.g. 'scoreboard'). */
  moduleKey: PreBuiltExplainerModuleKey
  /** Returns driver.js steps for this explainer. */
  getSteps: () => DriveStep[]
  /** Called when the tour is completed (user finishes all steps). */
  onComplete?: () => void
  /** Called when the user skips or closes the tour. */
  onSkip?: () => void
}

export interface UseDriverPreBuiltExplainerReturn {
  shouldShowExplainer: Ref<boolean>
  hydrateExplainerState: () => Promise<void>
  markExplainerSeen: (isNavigated?: boolean) => Promise<void>
  completeExplainer: () => Promise<void>
  skipExplainer: (options?: { destroy?: boolean; emit?: boolean }) => Promise<void>
  runTour: (options?: { force?: boolean }) => Promise<void>
  start: (options?: { force?: boolean }) => Promise<void>
  driverRef: Ref<Driver | null>
}

/**
 * Generic composable for pre-built driver.js explainers (scoreboard, future modules).
 * Visibility: only when current org is NOT GoTeam and user has not seen this explainer for this org.
 */
export function useDriverPreBuiltExplainer(
  options: UseDriverPreBuiltExplainerOptions
): UseDriverPreBuiltExplainerReturn {
  const { moduleKey, getSteps, onComplete, onSkip } = options
  const driverRef = ref<Driver | null>(null)
  const hasHydrated = ref(false)
  const completionHandled = ref(false)
  const isInternalDestroy = ref(false)
  const { status, seen, fetchStatus, markSeen } = usePrebuiltExplainer(moduleKey)

  const isCurrentOrganizationGoTeam = computed(
    () => authStore().isCurrentOrganizationGoTeam
  )

  const shouldShowExplainer = computed(
    () => hasHydrated.value && status.value != null && !isCurrentOrganizationGoTeam.value && !seen.value
  )

  const canResumeExplainer = computed(
    () => hasHydrated.value && status.value != null && !isCurrentOrganizationGoTeam.value && !status.value.is_navigated
  )

  async function hydrateExplainerState() {
    if (isCurrentOrganizationGoTeam.value || hasHydrated.value) {
      hasHydrated.value = true
      return
    }

    try {
      await fetchStatus()
      hasHydrated.value = true
    } catch (error) {
      hasHydrated.value = true
      console.error('Failed to fetch prebuilt explainer state', error)
    }
  }

  async function markExplainerSeen(isNavigated: boolean = false) {
    completionHandled.value = true

    try {
      await markSeen(isNavigated)
    } catch (error) {
      console.error('Failed to persist prebuilt explainer state', error)
    }
  }

  async function completeExplainer() {
    if (completionHandled.value) {
      return
    }

    await markExplainerSeen(true)
    onComplete?.()
    isInternalDestroy.value = true
    driverRef.value?.destroy()
  }

  async function skipExplainer(
    options: { destroy?: boolean; emit?: boolean } = {}
  ) {
    const { destroy = true, emit = true } = options

    if (!completionHandled.value) {
      await markExplainerSeen(false)
    }

    if (emit) {
      onSkip?.()
    }

    if (destroy) {
      isInternalDestroy.value = true
      driverRef.value?.destroy()
    }
  }

  async function runTour(options: { force?: boolean } = {}) {
    const { force = false } = options

    await hydrateExplainerState()

    if (force ? !canResumeExplainer.value : !shouldShowExplainer.value) return

    completionHandled.value = false

    const steps = getSteps()
    const driverObj = driver({
      showProgress: true,
      allowClose: true,
      overlayColor: '#000',
      overlayOpacity: 0.7,
      smoothScroll: true,
      disableActiveInteraction: true,
      steps,
      nextBtnText: 'Next →',
      prevBtnText: '← Back',
      doneBtnText: 'Got it',
      onDestroyed() {
        const wasInternalDestroy = isInternalDestroy.value
        isInternalDestroy.value = false
        driverRef.value = null

        if (!wasInternalDestroy && !completionHandled.value) {
          void skipExplainer({ destroy: false, emit: true })
        }
      },
      onCloseClick() {
        void skipExplainer()
      },
    })

    driverRef.value = driverObj
    driverObj.drive()
  }

  async function start(options: { force?: boolean } = {}) {
    const { force = false } = options

    await hydrateExplainerState()

    if (force ? !canResumeExplainer.value : !shouldShowExplainer.value) return

    nextTick(() => {
      void runTour({ force })
    })
  }

  return {
    shouldShowExplainer,
    hydrateExplainerState,
    markExplainerSeen,
    completeExplainer,
    skipExplainer,
    runTour,
    start,
    driverRef,
  }
}
