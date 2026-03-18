<template>
  <div>
    <Teleport to="body">
      <div v-if="showIntroModal" class="fixed inset-0 z-[10000]">
        <div class="absolute inset-0 bg-black/85 backdrop-blur-[3px]" @click="handleSkip" />

        <div class="relative flex min-h-screen items-center justify-center px-4 py-6 sm:px-6">
          <div
            class="relative w-full max-w-[36rem] rounded-2xl border border-white/70 bg-white p-5 shadow-[0_24px_80px_rgba(24,24,39,0.28)] dark:border-gray-700 dark:bg-gray-800 sm:p-6">
            <button type="button"
              class="absolute right-4 top-4 text-2xl leading-none text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Close" @click="handleSkip">
              &times;
            </button>

            <WelcomeSlide v-if="introStep === 'welcome'" />
            <WhatYouCanDoSlide v-else />

            <div class="mt-6">
              <ExplainerModalFooter :variant="introStep" :on-skip="handleSkip" :on-back="handleBack"
                :on-next="handleNext" />
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <div v-if="false" data-okrx-scoreboard-explainer-root aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { DriveStep } from 'driver.js'

//
import { useDriverPreBuiltExplainer } from '@/composables/utils/useDriverPreBuiltExplainer'
import OkrxType from '@/enum/modules/okrx/OkrxType'
import Status from '@/enum/modules/okrx/Status'
import PrebuiltExplainerType from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'
import { okrxStore } from '@/stores/okrx/okrx'
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'

// relative components
import WelcomeSlide from './components/WelcomeSlide.vue'
import WhatYouCanDoSlide from './components/WhatYouCanDoSlide.vue'
import ExplainerModalFooter from './components/ExplainerModalFooter.vue'

const emit = defineEmits<{
  (e: 'complete'): void
  (e: 'skip'): void
}>()

const POPOVER_CLASS = 'okrx-scoreboard-explainer-popover'

const WIDGET_SELECTOR = '[data-okrx-scoreboard-widget]'
const FIRST_OKRX_CONTAINER_SELECTOR = `${WIDGET_SELECTOR} .okrx-brainstorms-list .okrx-container:first-of-type`
const OBJECTIVE_AND_KEY_RESULTS_SELECTOR = `${WIDGET_SELECTOR} .okrx-brainstorms-list .okrx-container`
const FIRST_OBJECTIVE_SELECTOR = `${FIRST_OKRX_CONTAINER_SELECTOR} [data-okrx-objective]`
const FIRST_KEY_RESULT_SELECTOR = `${FIRST_OKRX_CONTAINER_SELECTOR} [data-okrx-key-result]`
const FIRST_XFACTOR_SELECTOR = `${FIRST_OKRX_CONTAINER_SELECTOR} [data-okrx-xfactor-card]`
const FIRST_OBJECTIVE_OPTIONS_TRIGGER_SELECTOR = `${FIRST_OKRX_CONTAINER_SELECTOR} [data-okrx-options-trigger]`
const FIRST_OBJECTIVE_EDIT_OPTION_SELECTOR = `${FIRST_OKRX_CONTAINER_SELECTOR} [data-okrx-edit-option]`
const OBJECTIVE_EDIT_MODAL_SELECTOR = '[data-okrx-edit-modal-shell]'
const OBJECTIVE_EDIT_MODAL_READY_SELECTOR = '[data-okrx-edit-modal-ready]'
const OBJECTIVE_EDIT_MODAL_CLOSE_SELECTOR = '[data-okrx-edit-modal-close]'
const OBJECTIVE_EDIT_MODAL_BLOCKER_SELECTOR = '[data-okrx-edit-modal-blocker]'
const ADD_OKRX_BUTTON_SELECTOR = `${WIDGET_SELECTOR} [data-okrx-add-button]`
const DEFAULT_FIRST_OBJECTIVE_DESCRIPTION =
  'Your main objective appears here. It represents the high-level outcome you want to achieve and provides overall direction for the scoreboard.'
const AMPLIFIED_INTELLIGENCE_OBJECTIVE_STATEMENT = 'Amplified Intelligence'
const AMPLIFIED_INTELLIGENCE_OBJECTIVE_DESCRIPTION =
  '<strong>Amplified Intelligence</strong> is a qualitative objective focused on maximizing your operational impact through AI. It serves as an inspirational goal to leverage advanced tools and AI-driven workflows to drive significant, measurable value across your projects by the end of 2026.'
const showIntroModal = ref(false)
const introStep = ref<'welcome' | 'whatYouCanDo'>('welcome')
const forceRunTour = ref(false)
const okrx = okrxStore()
const isScoreboardWidgetEnabled = computed(
  () => dashboardSettingStore().currentUserWidget?.scoreboards !== false
)
let scoreboardObserver: MutationObserver | null = null
let isStepSevenActive = false
let isHandlingStepSevenNavigation = false

function clickElement(selector: string) {
  const element = document.querySelector(selector)
  if (!element) return

  if (element instanceof HTMLElement && typeof element.click === 'function') {
    element.click()
    return
  }

  element.dispatchEvent(new MouseEvent('click', {
    bubbles: true,
    cancelable: true,
    view: window,
  }))
}

function waitForElement(selector: string, callback: () => void, timeout = 2000) {
  const startedAt = Date.now()

  const check = () => {
    if (document.querySelector(selector)) {
      callback()
      return
    }

    if (Date.now() - startedAt < timeout) {
      window.setTimeout(check, 50)
    }
  }

  check()
}

function waitForElementRemoval(selector: string, callback: () => void, timeout = 2000) {
  const startedAt = Date.now()

  const check = () => {
    if (!document.querySelector(selector)) {
      callback()
      return
    }

    if (Date.now() - startedAt < timeout) {
      window.setTimeout(check, 50)
    }
  }

  check()
}

function hasScoreboardExplainerTargets() {
  return isScoreboardWidgetEnabled.value && Boolean(document.querySelector(OBJECTIVE_AND_KEY_RESULTS_SELECTOR))
}

function waitForScoreboardExplainerTargets(timeout = 2500): Promise<boolean> {
  if (hasScoreboardExplainerTargets()) {
    return Promise.resolve(true)
  }

  return new Promise((resolve) => {
    const startedAt = Date.now()

    const check = () => {
      if (hasScoreboardExplainerTargets()) {
        resolve(true)
        return
      }

      if (Date.now() - startedAt >= timeout) {
        resolve(false)
        return
      }

      window.setTimeout(check, 50)
    }

    check()
  })
}

function syncExplainerVisibility() {
  if (isScoreboardWidgetEnabled.value && hasScoreboardExplainerTargets()) return

  isStepSevenActive = false
  isHandlingStepSevenNavigation = false
  showIntroModal.value = false
  forceRunTour.value = false
  setObjectiveEditModalInteractivity(true)
  closeObjectiveEditModal()
  driverRef.value?.destroy()
}

function handleStepSevenModalDismissed() {
  if (!isStepSevenActive || isHandlingStepSevenNavigation) return

  isStepSevenActive = false
  void skipExplainer({ emit: true })
}

function openFirstObjectiveEditModal() {
  clickElement(FIRST_OBJECTIVE_OPTIONS_TRIGGER_SELECTOR)
  window.setTimeout(() => {
    clickElement(FIRST_OBJECTIVE_EDIT_OPTION_SELECTOR)
  }, 120)
}

function closeObjectiveEditModal() {
  if (!document.querySelector(OBJECTIVE_EDIT_MODAL_SELECTOR)) return
  clickElement(OBJECTIVE_EDIT_MODAL_CLOSE_SELECTOR)
}

function setObjectiveEditModalInteractivity(isEnabled: boolean) {
  const modalShell = document.querySelector(OBJECTIVE_EDIT_MODAL_READY_SELECTOR)
  if (!(modalShell instanceof HTMLElement)) return
  const closeButton = modalShell.querySelector(OBJECTIVE_EDIT_MODAL_CLOSE_SELECTOR)

  if (isEnabled) {
    const blocker = modalShell.querySelector(OBJECTIVE_EDIT_MODAL_BLOCKER_SELECTOR)
    blocker?.remove()
    modalShell.style.position = ''
    if (closeButton instanceof HTMLElement) {
      closeButton.style.position = ''
      closeButton.style.zIndex = ''
    }
    return
  }

  if (modalShell.querySelector(OBJECTIVE_EDIT_MODAL_BLOCKER_SELECTOR)) return

  modalShell.style.position = 'relative'

  const blocker = document.createElement('div')
  blocker.setAttribute('data-okrx-edit-modal-blocker', 'true')
  blocker.setAttribute('aria-hidden', 'true')
  blocker.style.position = 'absolute'
  blocker.style.inset = '0'
  blocker.style.zIndex = '1000'
  blocker.style.background = 'transparent'
  blocker.style.cursor = 'default'
  blocker.addEventListener('click', (event) => {
    event.preventDefault()
    event.stopPropagation()
  })
  blocker.addEventListener('mousedown', (event) => {
    event.preventDefault()
    event.stopPropagation()
  })
  blocker.addEventListener('mouseup', (event) => {
    event.preventDefault()
    event.stopPropagation()
  })

  modalShell.appendChild(blocker)

  if (closeButton instanceof HTMLElement) {
    closeButton.style.position = 'relative'
    closeButton.style.zIndex = '1001'
  }
}

const { shouldShowExplainer, hydrateExplainerState, runTour, completeExplainer, skipExplainer, driverRef } = useDriverPreBuiltExplainer({
  moduleKey: PrebuiltExplainerType.Scoreboard,
  getSteps,
  onComplete: () => emit('complete'),
  onSkip: () => {
    isStepSevenActive = false
    isHandlingStepSevenNavigation = false
    setObjectiveEditModalInteractivity(true)
    closeObjectiveEditModal()
    emit('skip')
  },
})

function withWalkthroughProgress(step: DriveStep, currentStep: number): DriveStep {
  const existingPopover = step.popover || {}
  const existingOnPopoverRender = existingPopover.onPopoverRender

  return {
    ...step,
    popover: {
      ...existingPopover,
      onPopoverRender: (popover: any, options: any) => {
        popover?.wrapper?.style?.setProperty('--walkthrough-progress', `${(currentStep / 9) * 100}%`)
        popover?.wrapper?.style?.setProperty(
          '--walkthrough-progress-radius-right',
          currentStep === 9 ? '0.75rem' : '0'
        )
        existingOnPopoverRender?.(popover, options)
      }
    }
  }
}

function getFirstObjectiveDescription() {
  const hasAmplifiedIntelligenceObjective = okrx.entries.some((entry) =>
    entry.type === OkrxType.Okr &&
    entry.objective_statement === AMPLIFIED_INTELLIGENCE_OBJECTIVE_STATEMENT &&
    entry.status === Status.Active
  )

  return hasAmplifiedIntelligenceObjective
    ? AMPLIFIED_INTELLIGENCE_OBJECTIVE_DESCRIPTION
    : DEFAULT_FIRST_OBJECTIVE_DESCRIPTION
}

function getSteps(): DriveStep[] {
  const steps: DriveStep[] = [
    {
      element: WIDGET_SELECTOR,
      popover: {
        title: 'Your OKRx Scoreboard',
        description:
          "This is your central hub for tracking Objectives and Key Results. We've set up a sample scoreboard to help you get started.",
        side: 'left',
        align: 'start',
        showButtons: ['next', 'close'],
        nextBtnText: 'Next',
        showProgress: true,
        progressText: '1 of 9',
        popoverClass: POPOVER_CLASS,
      },
    },
    {
      element: OBJECTIVE_AND_KEY_RESULTS_SELECTOR,
      popover: {
        title: 'Objectives & Key Results',
        description:
          'Your objective appear here with their Key Results and X-Factors nested below. Each objective represents a high level goal.',
        side: 'right',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '2 of 9',
        popoverClass: POPOVER_CLASS,
      },
    },
    {
      element: FIRST_OBJECTIVE_SELECTOR,
      popover: {
        title: 'Objective',
        description: getFirstObjectiveDescription(),
        side: 'right',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '3 of 9',
        popoverClass: POPOVER_CLASS,
      },
    },
    {
      element: FIRST_KEY_RESULT_SELECTOR,
      popover: {
        title: 'Key Results',
        description:
          'Key Results are the specific, quantitative milestones used to track the success of your objective. In this dashboard, they function as follows:<br><br>• <strong>Measurable Targets:</strong> Each Key Result defines exactly what to measure, such as a dollar amount, a numerical count, or a percentage.<br>• <strong>Progress Tracking:</strong> They visualize your current status against your final target or goal.<br>• <strong>Time-Bound:</strong> Every Key Result has a specific deadline, typically aligning with the end of the year or a project phase.',
        side: 'right',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '4 of 9',
        popoverClass: POPOVER_CLASS,
      },
    },
    {
      element: FIRST_XFACTOR_SELECTOR,
      popover: {
        title: 'X-Factors',
        description:
          'X-Factors are the actionable drivers used to influence your Key Results. They break down high-level goals into manageable behaviors:<br><br>• <strong>Direct Influence:</strong> These represent specific actions or habits you can directly control.<br>• <strong>Consistency Tracking:</strong> They measure how often you perform an action, such as weekly sessions.<br>• <strong>Clear Output:</strong> Each combines a tangible quantity and action, such as completing more than 5 Deep Work sessions per week.',
        side: 'right',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '5 of 9',
        popoverClass: POPOVER_CLASS,
      },
    },
    {
      element: FIRST_OBJECTIVE_OPTIONS_TRIGGER_SELECTOR,
      popover: {
        title: 'Edit',
        description:
          "Click the three dots (more options) to open the menu. Select 'Edit' to adjust target values, measurement types, dates, and more.",
        side: 'right',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '6 of 9',
        popoverClass: POPOVER_CLASS,
        onNextClick: () => {
          openFirstObjectiveEditModal()
          waitForElement(OBJECTIVE_EDIT_MODAL_READY_SELECTOR, () => {
            const driver = driverRef.value
            if (!driver) return
            // Jump directly to step 7 so step 6 popover is replaced immediately.
            window.requestAnimationFrame(() => {
              driver.moveTo(6)
              driver.refresh()
            })
          })
        },
      },
    },
    {
      element: OBJECTIVE_EDIT_MODAL_READY_SELECTOR,
      stagePadding: 16,
      stageRadius: 16,
      onHighlightStarted: () => {
        isStepSevenActive = true
        isHandlingStepSevenNavigation = false
        // Wait for the fully rendered modal, not the loading state.
        waitForElement(OBJECTIVE_EDIT_MODAL_READY_SELECTOR, () => {
          setObjectiveEditModalInteractivity(false)
        })
      },
      popover: {
        title: 'Customize Your Targets',
        description:
          "Customize targets based on your team's capacity and goals.",
        side: 'left',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '7 of 9',
        popoverClass: POPOVER_CLASS,
        onPrevClick: () => {
          const driver = driverRef.value
          if (!driver) return
          isStepSevenActive = false
          isHandlingStepSevenNavigation = true
          setObjectiveEditModalInteractivity(true)
          clickElement(OBJECTIVE_EDIT_MODAL_CLOSE_SELECTOR)
          waitForElementRemoval(OBJECTIVE_EDIT_MODAL_SELECTOR, () => {
            window.setTimeout(() => {
              isHandlingStepSevenNavigation = false
              driver.drive(5)
            }, 50)
          })
        },
        onNextClick: () => {
          const driver = driverRef.value
          if (!driver) return
          isStepSevenActive = false
          isHandlingStepSevenNavigation = true
          setObjectiveEditModalInteractivity(true)
          clickElement(OBJECTIVE_EDIT_MODAL_CLOSE_SELECTOR)
          waitForElementRemoval(OBJECTIVE_EDIT_MODAL_SELECTOR, () => {
            window.setTimeout(() => {
              isHandlingStepSevenNavigation = false
              driver.drive(7)
            }, 50)
          })
        },
      },
    } as any,
    {
      element: ADD_OKRX_BUTTON_SELECTOR,
      popover: {
        title: 'Add New OKRx',
        description:
          "Ready to create your own? Click here to add a new Objective with Key Results tailored to your goals.",
        side: 'bottom',
        align: 'start',
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Next',
        doneBtnText: 'Next',
        showProgress: true,
        progressText: '8 of 9',
        popoverClass: POPOVER_CLASS,
        onPrevClick: () => {
          openFirstObjectiveEditModal()
          waitForElement(OBJECTIVE_EDIT_MODAL_READY_SELECTOR, () => {
            const driver = driverRef.value
            if (!driver) return
            window.requestAnimationFrame(() => {
              driver.drive(6)
            })
          })
        },
      },
    },
    {
      popover: {
        title: "You're All Set!",
        description:
          "Now you understand the structure (O -> KR -> X). You're ready to build your own scoreboard!",
        showButtons: ['previous', 'next', 'close'],
        prevBtnText: 'Back',
        nextBtnText: 'Start',
        doneBtnText: 'Start',
        showProgress: true,
        progressText: '9 of 9',
        popoverClass: `${POPOVER_CLASS} ${POPOVER_CLASS}--final`,
        onNextClick: () => {
          void completeExplainer()
        },
      },
    },
  ]

  return steps.map((step, index) => withWalkthroughProgress(step, index + 1))
}

function openIntroModal(force: boolean = false) {
  if (!isScoreboardWidgetEnabled.value) return
  if (!force && !shouldShowExplainer.value) return
  forceRunTour.value = force
  introStep.value = 'welcome'
  showIntroModal.value = true
}

function handleSkip() {
  showIntroModal.value = false
  forceRunTour.value = false
  void skipExplainer({ emit: true })
}

function handleBack() {
  introStep.value = 'welcome'
}

async function handleNext() {
  if (introStep.value === 'welcome') {
    introStep.value = 'whatYouCanDo'
    return
  }

  if (!isScoreboardWidgetEnabled.value) {
    showIntroModal.value = false
    forceRunTour.value = false
    return
  }

  const hasExplainerTargets = await waitForScoreboardExplainerTargets()
  const shouldForceRunTour = forceRunTour.value
  forceRunTour.value = false
  showIntroModal.value = false

  if (!hasExplainerTargets) return

  nextTick(() => {
    void runTour({ force: shouldForceRunTour })
  })
}

async function start(options: { force?: boolean } = {}) {
  const { force = false } = options
  await hydrateExplainerState()
  if (!isScoreboardWidgetEnabled.value) return
  const hasExplainerTargets = await waitForScoreboardExplainerTargets()
  if (!hasExplainerTargets) return
  openIntroModal(force)
}

onMounted(() => {
  const widget = document.querySelector(WIDGET_SELECTOR) ?? document.body

  scoreboardObserver = new MutationObserver(() => {
    syncExplainerVisibility()
    if (!document.querySelector(OBJECTIVE_EDIT_MODAL_SELECTOR)) {
      handleStepSevenModalDismissed()
    }
  })

  scoreboardObserver.observe(widget, {
    childList: true,
    subtree: true,
  })
})

onBeforeUnmount(() => {
  scoreboardObserver?.disconnect()
  scoreboardObserver = null
  isStepSevenActive = false
  isHandlingStepSevenNavigation = false
})

watch(isScoreboardWidgetEnabled, (isEnabled) => {
  if (!isEnabled) {
    syncExplainerVisibility()
  }
})

defineExpose({
  runTour,
  start,
  shouldShowExplainer,
})
</script>

<!-- Minimal styles for driver.js popover wrapper only (driver creates this DOM; we cannot use Tailwind on it) -->
<style>
/* Backdrop: ensure overlay is visible and modal-like */
.driver-overlay {
  fill: #000 !important;
  opacity: 0.7 !important;
}

/* driver.js hides overflow on the active target's parent by default.
   In the dashboard layout, that causes pane clipping and visible shifts
   on the surrounding columns while the walkthrough is running. */
.driver-active :not(body):has(> .driver-active-element) {
  overflow: visible !important;
}


.driver-popover {
  max-width: 430px !important;
}


/* Intro slides (body): centered, wider modal */
.okrx-scoreboard-explainer-popover--intro.driver-popover {
  position: fixed !important;
  left: 50% !important;
  top: 50% !important;
  right: auto !important;
  bottom: auto !important;
  transform: translate(-50%, -50%);
  max-width: 28rem;
  min-width: 24rem;
  width: 90vw;
}

.okrx-scoreboard-explainer-popover--final.driver-popover {
  position: fixed !important;
  left: 50% !important;
  top: 50% !important;
  right: auto !important;
  bottom: auto !important;
  transform: translate(-50%, -50%);
}



.okrx-scoreboard-explainer-popover.driver-popover {
  max-width: 34rem;
  border-radius: 0.75rem;
  background-color: #fff;
  padding: 1rem 1rem 0.875rem;
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  overflow: hidden;
  --walkthrough-progress: 0%;
  --walkthrough-progress-radius-right: 0;
}

.okrx-scoreboard-explainer-popover.driver-popover::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 4px;
  width: var(--walkthrough-progress);
  background: #4d11f6;
  border-top-left-radius: 0.75rem;
  border-top-right-radius: var(--walkthrough-progress-radius-right);
  z-index: 2;
}

.okrx-scoreboard-explainer-popover--intro.driver-popover {
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
}

.dark .okrx-scoreboard-explainer-popover.driver-popover {
  background-color: #1f2937;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-title {
  margin: 0 1.75rem 0.625rem 0;
  text-align: left;
  font-size: 1.2rem;
  line-height: 2rem;
  font-weight: 700;
  color: #4d11f6;
  font-family: inherit;
}

.dark .okrx-scoreboard-explainer-popover.driver-popover .driver-popover-title {
  color: #fff;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-description {
  font-size: 0.875rem;
  line-height: 1.375rem;
  color: #4b5563;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.dark .okrx-scoreboard-explainer-popover.driver-popover .driver-popover-description {
  color: #9ca3af;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-footer {
  margin-top: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-navigation-btns {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0;
  margin-top: 0;
  margin-left: auto;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-navigation-btns button+button {
  margin-left: 0.25rem;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-prev-btn,
.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-next-btn {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  border-radius: 0.375rem;
  border: 1px solid #4d11f6;
  padding: 0.375rem 0.75rem;
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.25rem;
  font-weight: 500;
  color: #4d11f6;
  background: transparent;
  background-image: none;
  text-shadow: none;
  text-decoration: none;
  letter-spacing: 0;
  box-shadow: none;
  white-space: nowrap;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-next-btn {
  background: #4d11f6;
  color: #fff;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-prev-btn:hover,
.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-prev-btn:focus {
  background: #fff;
  color: #4d11f6;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-next-btn:hover,
.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-next-btn:focus {
  background: #4d11f6;
  color: #fff;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-close-btn {
  position: absolute;
  right: 0.75rem;
  top: 0.75rem;
  padding: 0.25rem;
  border-radius: 0.25rem;
  color: #9ca3af;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-close-btn:hover {
  color: #4b5563;
}

.dark .okrx-scoreboard-explainer-popover.driver-popover .driver-popover-close-btn:hover {
  color: #d1d5db;
}

.okrx-scoreboard-explainer-popover.driver-popover .driver-popover-progress-text {
  font-size: 0.75rem;
  line-height: 1rem;
  color: #6b7280;
  display: inline-flex;
  align-items: center;
  min-height: 2rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.dark .okrx-scoreboard-explainer-popover.driver-popover .driver-popover-progress-text {
  color: #9ca3af;
}
</style>
