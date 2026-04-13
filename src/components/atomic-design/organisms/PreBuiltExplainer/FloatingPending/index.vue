<template>
  <div v-if="shouldShowLauncher">
    <button
      type="button"
      class="explainer-launcher fixed bottom-5 right-5 z-[1002] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_16px_40px_rgba(77,17,246,0.32)] transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/20"
      :class="{ 'scale-105': open }"
      aria-label="Open pending explainers"
      @click="togglePopover"
    >
      <Fa :icon="['fal', 'eye']" class="text-xl" />
      <span class="absolute -right-1 -top-1 min-w-[1.25rem] rounded-full bg-warning px-1.5 py-0.5 text-[0.6875rem] font-semibold leading-none text-white">
        {{ pendingExplainers.length }}
      </span>
    </button>

    <button
      v-if="open"
      type="button"
      class="fixed inset-0 z-[1001] cursor-default bg-transparent"
      aria-label="Close pending explainers"
      @click="open = false"
    />

    <div
      v-if="open"
      class="fixed bottom-24 right-5 z-[1002] w-[22rem] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:border-gray-700 dark:bg-black-700"
    >
      <div class="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-gray-900 dark:text-white">Pending explainers</div>
            <div class="text-xs text-gray-500 dark:text-black-400">
              Walkthroughs you have seen but not completed yet.
            </div>
          </div>
          <button
            type="button"
            class="rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Close pending explainers popover"
            @click="open = false"
          >
            <Fa :icon="['fal', 'times']" />
          </button>
        </div>
      </div>

      <div class="max-h-[18rem] overflow-y-auto p-3">
        <div
          v-for="explainer in pendingExplainers"
          :key="explainer.type_of_explainer"
          class="mb-2 rounded-xl border border-warning/20 bg-warning/5 p-3 last:mb-0 dark:border-warning/30 dark:bg-warning/10"
        >
          <div class="flex items-start gap-3">
            <div class="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-warning shadow-sm dark:bg-gray-800">
              <Fa :icon="['fal', 'eye']" />
            </div>

            <div class="min-w-0 flex-1">
              <div class="text-sm font-semibold text-gray-900 dark:text-white">
                {{ getExplainerLabel(explainer.type_of_explainer) }}
              </div>
              <div class="mt-1 text-xs leading-5 text-gray-600 dark:text-black-400">
                {{ getExplainerDescription(explainer.type_of_explainer) }}
              </div>
              <div class="mt-3 flex items-center justify-between gap-3">
                <div class="inline-flex rounded-full bg-white px-2 py-1 text-[0.6875rem] font-medium text-warning shadow-sm dark:bg-gray-800">
                  Uncharted yet
                </div>
                <button
                  type="button"
                  class="inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary"
                  @click="exploreExplainer(explainer.type_of_explainer)"
                >
                  Explore
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// enums
import PrebuiltExplainerType, {
  PREBUILT_EXPLAINER_OPEN_EVENT,
  SupportedPrebuiltExplainerTypes,
} from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

// stores
import { authStore } from '@/stores/auth'
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'
import { prebuiltExplainerStore } from '@/stores/user_prebuilt_explainer'

const store = prebuiltExplainerStore()
const open = ref(false)
const route = useRoute()
const router = useRouter()
const SCOREBOARD_EXPLAINER_TARGET_SELECTOR = '[data-okrx-scoreboard-widget] .okrx-brainstorms-list .okrx-container'
const hasScoreboardExplainerTargets = ref(false)
let scoreboardObserver: MutationObserver | null = null

const currentOrganizationId = computed(
  () => authStore().currentOrganization?.organization_id ?? null
)
const isScoreboardWidgetEnabled = computed(
  () => dashboardSettingStore().currentUserWidget?.scoreboards !== false
)

const isCurrentOrganizationGoTeam = computed(
  () => authStore().isCurrentOrganizationGoTeam
)

const pendingExplainers = computed(() =>
  SupportedPrebuiltExplainerTypes
    .map((type) => store.getStatus(type))
    .filter((status): status is NonNullable<typeof status> => !!status)
    .filter((status) => status.seen && !status.is_navigated)
    .filter((status) =>
      status.type_of_explainer !== PrebuiltExplainerType.Scoreboard
      || (isScoreboardWidgetEnabled.value && hasScoreboardExplainerTargets.value)
    )
)

const shouldShowLauncher = computed(
  () => !isCurrentOrganizationGoTeam.value && pendingExplainers.value.length > 0 && false
)

function getExplainerLabel(type_of_explainer: PrebuiltExplainerType) {
  if (type_of_explainer === PrebuiltExplainerType.Scoreboard) {
    return 'OKRx Scoreboard'
  }

  return type_of_explainer
}

function getExplainerDescription(type_of_explainer: PrebuiltExplainerType) {
  if (type_of_explainer === PrebuiltExplainerType.Scoreboard) {
    return 'You opened the scoreboard walkthrough but have not reached the final step yet.'
  }

  return 'This explainer has not been fully navigated yet.'
}

async function hydrateExplainers() {
  if (currentOrganizationId.value == null || isCurrentOrganizationGoTeam.value) {
    open.value = false
    return
  }

  await Promise.all(
    SupportedPrebuiltExplainerTypes.map(async (type_of_explainer) => {
      if (store.getStatus(type_of_explainer)) {
        return store.getStatus(type_of_explainer)
      }

      try {
        return await store.fetchStatus(type_of_explainer)
      } catch (error) {
        console.error(`Failed to fetch ${type_of_explainer} explainer status`, error)
        return null
      }
    })
  )
}

function syncScoreboardExplainerTargets() {
  hasScoreboardExplainerTargets.value = Boolean(
    document.querySelector(SCOREBOARD_EXPLAINER_TARGET_SELECTOR)
  )
}

function togglePopover() {
  open.value = !open.value
}

async function exploreExplainer(type_of_explainer: PrebuiltExplainerType) {
  open.value = false

  const organizationUuid = authStore().currentOrganization?.uuid

  if (type_of_explainer === PrebuiltExplainerType.Scoreboard && route.name !== 'dashboard.view' && organizationUuid) {
    await router.push({
      name: 'dashboard.view',
      params: {
        uuid: organizationUuid,
      },
    })
  }

  await nextTick()

  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent(PREBUILT_EXPLAINER_OPEN_EVENT, {
      detail: {
        type_of_explainer,
      },
    }))
  }, 250)
}

onMounted(() => {
  syncScoreboardExplainerTargets()

  scoreboardObserver = new MutationObserver(() => {
    syncScoreboardExplainerTargets()
  })

  scoreboardObserver.observe(document.body, {
    childList: true,
    subtree: true,
  })

  void hydrateExplainers()
})

onBeforeUnmount(() => {
  scoreboardObserver?.disconnect()
  scoreboardObserver = null
})

watch(currentOrganizationId, () => {
  open.value = false
  syncScoreboardExplainerTargets()
  void hydrateExplainers()
})

watch(() => route.fullPath, async () => {
  await nextTick()
  syncScoreboardExplainerTargets()
})

watch(shouldShowLauncher, (value) => {
  if (!value) {
    open.value = false
  }
})
</script>

<style scoped>
.explainer-launcher {
  animation: explainer-jump 1.8s ease-in-out infinite;
}

@keyframes explainer-jump {
  0%,
  100% {
    transform: translateY(0);
  }

  15% {
    transform: translateY(-10px);
  }

  30% {
    transform: translateY(0);
  }

  45% {
    transform: translateY(-5px);
  }

  60% {
    transform: translateY(0);
  }
}
</style>
