<template>
  <div data-okrx-scoreboard-widget>
    <!-- <PreBuiltExplainerScoreboard
      v-if="!isCurrentOrganizationGoTeam"
      ref="scoreboardExplainerRef"
    /> -->
    <Accordion title="OKRx Scoreboard">
      <div class="space-y-2 bg-white rounded dark:bg-black-700">
        <div class="flex">

          <div class="w-full my-4 rounded">
            <div class="text-gray-600 text-base">
              <div class="flex items-center space-x-4 justify-between"
                v-if="!isSettingsActive">

                <div class="line-nav flex border-b w-full dark:border-b-gray-600">
                  <div class="nav-item px-3 py-2 cursor-pointer"
                    :class="view == 'team-member' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500 dark:text-black-400'"
                    @click="view = 'team-member'">Your Scoreboards</div>
                  <div class="nav-item px-3 py-2 cursor-pointer"
                    :class="view == 'single-scoreboard' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500 dark:text-black-400'"
                    @click="view = 'single-scoreboard'">Team Scoreboard</div>
                  <div class="nav-item px-3 py-2 cursor-pointer"
                    :class="view == 'multiple-scoreboard' ? 'active text-primary border-b-2 border-primary dark:text-white dark:border-white' : 'text-gray-500 dark:text-black-400'"
                    @click="view = 'multiple-scoreboard'">All Scoreboards <span
                      class="text-xs bg-[#4d11f62e] text-primary p-1 rounded dark:bg-black-800 dark:text-white">For
                      Leaders</span></div>
                </div>

                <Button class="!rounded !p-2 !px-3 ml-auto dark:!bg-black-600 dark:!border-gray-600 dark:!text-white" color="light" @click="isSettingsActive = !isSettingsActive"
                  v-tippy="'Settings'">
                  <Fa :icon="['fal', 'cog']" />
                </Button>
              </div>

              <div class="flex justify-between items-center mb-4" v-else>
                <p class="font-semibold text-gray-900 text-[.875rem] dark:text-white">Settings</p>

                <div class="flex items-center space-x-2">
                  <Button class="rounded-md py-[0.4rem] dark:!bg-black-600 dark:!border-gray-600 dark:!text-white" color="light" size="xs" @click="cancel" v-tippy="'Back'">
                    <span class="cursor-pointer text-[12px]">
                      <Fa :icon="['fal', 'arrow-left']" class="fa-lg cursor-pointer mr-1" /> <span
                        class="text-[12px] hidden lg:inline xl:hidden 2xl:inline">Back</span>
                    </span></Button>
                </div>
              </div>
            </div>


            <div>
              <!-- SETTINGS  -->
              <div v-show="isSettingsActive">
                <div>

                  <div
                    class="flex items-center space-x-1 mt-2 p-4 bg-blue-50 rounded-md border border-blue-400 dark:bg-black-600 dark:border-gray-600">
                    <Fa :icon="['fas', 'info-circle']" class="text-primary dark:text-white" />
                    <div class="text-sm text-primary font-semibold dark:text-white">The settings will only be applicable
                      to this panel.
                    </div>
                  </div>

                  <div class="space-y-4 border-b pb-5 dark:border-b-gray-600" v-if="usePermission().isAdmin()">
                    <div class="mt-4">
                      <p class="font-semibold text-gray-700 text-base dark:text-white">Multiple Scoreboard Selection</p>
                    </div>

                    <div
                      class="flex items-center border border-gray-300 p-3 rounded-md my-3 bg-white dark:bg-black-900 dark:border-gray-600">
                      <Switch v-model="selectedOptions.multiple" />
                      <div class="dark:text-white">
                        <span>Allow Multiple Scoreboards</span>
                        <div class="text-sm text-gray-500 dark:text-black-400">Show multiple OKRx from different
                          Individual or Team
                          Scoreboards.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="mt-4">
                    <p class="font-semibold text-gray-700 text-base dark:text-white">Date Coverage</p>
                  </div>

                  <div
                    class="border border-gray-300 p-3 rounded-md my-3 bg-white dark:border-gray-600 dark:bg-black-900">
                    <div class="flex items-start">
                      <Switch v-model="setDateCoverage" class="mt-3" />
                      <div class="dark:text-white">
                        <span>Date Range Selection</span>
                        <div class="text-sm text-gray-500 dark:text-black-400">The time period shown on your scoreboard.
                          <span class="invisible">expansion
                            test text</span>
                        </div>

                        <div class="my-3" v-if="setDateCoverage">
                          <DateFilter :form="form" />
                        </div>
                      </div>
                    </div>
                  </div>


                  <div class="mt-4">
                    <p class="font-semibold text-gray-700 text-base dark:text-white">Ownership</p>
                  </div>

                  <div
                    class="flex items-center border border-gray-300 p-3 rounded-md my-3 bg-white dark:border-gray-600 dark:bg-black-900">
                    <Switch v-model="selectedOptions.individual" />
                    <div class="dark:text-white">
                      <span class="dark:text-black-400">Individual Scoreboards</span>
                      <div class="text-sm text-gray-500 dark:text-black-400">Show Individual OKRx Scoreboards Panel.
                      </div>
                    </div>
                  </div>

                  <div
                    class="flex items-center border border-gray-300 p-3 rounded-md my-3 bg-white dark:border-gray-600 dark:bg-black-900">
                    <Switch v-model="selectedOptions.team" />
                    <div class="dark:text-white">
                      <span class="dark:text-black-400">Team Scoreboards</span>
                      <div class="text-sm text-gray-500 dark:text-black-400">Show Team OKRx Scoreboards Panel.</div>
                    </div>
                  </div>

                  <div
                    class="flex items-center border border-gray-300 p-3 rounded-md my-3 bg-white dark:border-gray-600 dark:bg-black-900">
                    <Switch v-model="selectedOptions.reference" />
                    <div class="dark:text-white">
                      <span class="dark:text-black-400">Reference Scoreboards</span>
                      <div class="text-sm text-gray-500 dark:text-black-400">Show Team's Reference OKRx Scoreboards
                        Panel.</div>
                    </div>
                  </div>

                  <div class="space-y-4" v-if="usePermission().isAdmin()">
                    <div class="mt-8 flex items-center space-x-2">
                      <p class="font-semibold text-gray-700 text-base dark:text-white">Top Level Goals</p>
                      <span class="text-xs font-semibold bg-primary text-white p-2 py-1 rounded">{{
                        topGoalOkrx.length }}</span>
                    </div>

                    <div
                      class="flex items-start space-x-1 mt-2 p-4 bg-[#ffa9531f] rounded-md border border-[#ffa953] dark:bg-black-600 dark:border-gray-600">
                      <Fa :icon="['fas', 'info-circle']" class="text-warning dark:text-white" />
                      <div class="text-sm text-warning font-semibold dark:text-white">
                        Admins can prioritize and add top-level goals on the Scoreboards within the OKRx dashboard,
                        ensuring the team stays aligned with key objectives.
                      </div>
                    </div>

                    <div>
                      <SortTopGoal :top-goals="topGoalOkrx" :organization-id="currentOrganizationId" />
                    </div>

                    <button type="button" @click="addTopGoalModal?.show()" v-if="topGoalOkrx.length < 3"
                      class="w-full flex items-center px-2 py-0 space-x-2 border border-dashed border-gray-300 hover:border-blue-600 rounded-md dark:hover:border-white">
                      <OKRxIcon :is-active="true" width="15" />
                      <p class="text-gray-700 font-medium text-sm dark:text-black-400">Select OKRx Scoreboard</p>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Team Member Scoreboards -->
              <div v-if="view == 'team-member' && !isSettingsActive" class="py-5">
                <Button class="!text-base !px-2 !py-1 mb-3 !rounded mt-1" outlined variant="primary" @click="create" data-okrx-add-button>
                  <Fa :icon="['fa', 'plus']" class="fa-xs cursor-pointer" /> <span class=" text-[12px]">Add OKRx</span>
                </Button>
                <Brainstorm class="w-[94%]" ref="userBrainstorm" :okrxable-id="current_member.user_id" okrxable-type="user" :mode="'okrx-display-user'" />
              </div>
              <!-- SINGLE SCOREBOARD -->
              <div v-if="view == 'single-scoreboard'" class="py-3">
                <div class="flex items-center pb-5 mt-2"
                  v-if="(usePermission().isAdmin() && selectedOptions.multiple) && !isSettingsActive">
                  <HuddleGroupSelect :query="computedQuery" @isSelectedLoading="handleLoading"
                    @selectedHuddle="handleSelectedHuddle" />
                </div>
                <div v-show="(isActiveHuddleLoad || isSelectedLoading) && !isSettingsActive">
                  <PerfectScrollbar class="h-full">
                    <div class="py-4 mx-3 border-b dark:border-b-gray-600">
                      <div class="flex items-center space-x-1">
                        <Fa :icon="['fa', 'star']" class="text-indigo-600" />
                        <p class="text-sm dark:text-white">Top Level Goals</p>
                      </div>
                      <div class="space-y-2 mt-3">
                        <TopGoalOkrx v-for="okrx in topGoalOkrx" :key="okrx.okrx_display_id" :okrx-display="okrx" />
                      </div>
                      <div v-if="!topGoalOkrx.length" class="rounded border text-gray-600 p-2 text-base text-center dark:border-gray-600 dark:text-black-400">
                        No top level goal selected
                      </div>
                    </div>

                    <div class="py-4 mx-3" v-show="selectedOptions.reference">
                      <div>
                        <span class="text-sm dark:text-black-400"> Reference Scoreboards </span>
                      </div>
                      <div v-if="activeHuddle === null" class="rounded border text-gray-600 p-2 text-base text-center dark:border-gray-600 dark:text-black-400">
                        No huddle selected
                      </div>
                      <!-- @vue-ignore -->
                      <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                        :okrxDisplayType="OkrxDisplayType.Reference" :date-filter="form"
                        :isDateCoverage="setDateCoverage" v-else />
                    </div>

                    <div class="py-4 mx-3" :class="{ 'border-t dark:border-t-gray-600': selectedOptions.reference }"
                      v-show="selectedOptions.team">
                      <div>
                        <span class="text-sm dark:text-black-400"> Team Scoreboards </span>
                      </div>
                      <div v-if="activeHuddle === null" class="rounded border text-gray-600 p-2 text-base text-center dark:border-gray-600 dark:text-black-400">
                        No huddle selected
                      </div>
                      <!-- @vue-ignore -->
                      <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                        :okrxDisplayType="OkrxDisplayType.Team" :date-filter="form" :isDateCoverage="setDateCoverage"
                        v-else />
                    </div>

                    <div class="py-4 mx-3" :class="{ 'border-t dark:border-t-gray-600': selectedOptions.team }"
                      v-show="selectedOptions.individual">
                      <div>
                        <span class="text-sm dark:text-black-400"> Individual Scoreboards </span>
                      </div>
                      <div v-if="activeHuddle === null" class="rounded border text-gray-600 p-2 text-base text-center dark:text-black-400 dark:border-gray-600 dark:text-black-400">
                        No huddle selected
                      </div>
                      <!-- @vue-ignore -->
                      <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                        :okrxDisplayType="OkrxDisplayType.User" :ownerId="current_member?.user_id" :date-filter="form"
                        :isDateCoverage="setDateCoverage" v-else />
                    </div>

                    <div v-if="!selectedOptions.reference && !selectedOptions.team && !selectedOptions.individual"
                      class="border text-gray-600 p-2 text-base text-center rounded mt-4 dark:border-gray-600 dark:text-black-400">No scoreboard selected</div>
                  </PerfectScrollbar>
                </div>

                <div v-show="!isSettingsActive && !isActiveHuddleLoad && !isSelectedLoading">
                  <LoaderPlaceholder class="pt-4" />
                </div>
              </div>

              <div v-if="view == 'multiple-scoreboard' && !isSettingsActive" class="py-3">
                <MultipleScoreboard @added-multiple-okrxs="getMultipleOkrxs" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Accordion>
    <AddTopGoal ref="addTopGoalModal" :order="topGoalOkrx.length + 1" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { Button } from 'flowbite-vue'
import Cookies from 'js-cookie'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import usePermission from '@/composables/usePermission'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import PrebuiltExplainerType, {
  PREBUILT_EXPLAINER_OPEN_EVENT,
} from '@/enum/modules/prebuilt_explainer/PrebuiltExplainerType'

//types
import type { User } from '@/types/User/User';

// store
import { authStore } from '@/stores/auth'
import { okrxDisplayStore } from '@/stores/okrx/okrx_display'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'
import OKRxIcon from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import Switch from './components/SwitchFilter.vue'
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'

// relative components
import Accordion from '../../Accordion.vue'
import HuddleGroupSelect from './components/HuddleGroupSelect.vue'
import DateFilter from './components/DateFilter.vue'
import AddTopGoal from './components/TopGoalOkrx/components/Add.vue'
import SortTopGoal from './components/TopGoalOkrx/components/Sort.vue'
import TopGoalOkrx from './components/TopGoalOkrx/index.vue'
import MultipleScoreboard from './components/MultipleScoreboard/index.vue'
import PreBuiltExplainerScoreboard from '@/components/atomic-design/organisms/PreBuiltExplainer/Scoreboard/index.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
})

const selectedOptions = ref({
  reference: true,
  team: true,
  individual: true,
  multiple: true,
});

const setDateCoverage = ref(false)

const form = ref(new Form({
  date_range: {
    from: null,
    to: null,
  },
}))

const isSelectedLoading = ref(false)
const activeHuddle = ref(null)
const isActiveHuddleLoad = ref(false)
const isSettingsActive = ref(false)
const addTopGoalModal = ref<InstanceType<typeof AddTopGoal>>()
const userBrainstorm = ref<InstanceType<typeof Brainstorm>>()
const scoreboardExplainerRef = ref<InstanceType<typeof PreBuiltExplainerScoreboard> | null>(null)

const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)
const isCurrentOrganizationGoTeam = computed(() => authStore().isCurrentOrganizationGoTeam)
const computedQuery = computed(() => {
  return {
    user_id: props.current_member.user_id, eager_loads: [
      'huddleUsers.user.profile'
    ],
    use_fetch_history: true
  }
})

const topGoalOkrx = computed(() => {
  return okrxDisplayStore().entries.filter(i =>
    i.okrx_displayable_type === 'organization' &&
    i.okrx_displayable_id === currentOrganizationId.value &&
    i.type === OkrxDisplayType.TopGoalOkr).sort((a, b) => a.order - b.order)
})

const view = ref('team-member')

function handleOpenPrebuiltExplainer(event: Event) {
  const customEvent = event as CustomEvent<{ type_of_explainer?: PrebuiltExplainerType }>

  if (customEvent.detail?.type_of_explainer !== PrebuiltExplainerType.Scoreboard) {
    return
  }

  scoreboardExplainerRef.value?.start({ force: true })
}

function handleLoading(isLoading: boolean) {
  isSelectedLoading.value = isLoading
}

function handleSelectedHuddle(huddle: any) {
  activeHuddle.value = huddle.huddle_id
}

const updateActiveHuddle = () => {
  const storedHuddle = JSON.parse(localStorage.getItem(`dashboard_active_huddle_${currentOrganizationId.value}`) || 'null');
  if (storedHuddle && storedHuddle.huddle_id !== activeHuddle.value) {
    activeHuddle.value = storedHuddle.huddle_id;
  }
}

function cancel() {
  isSettingsActive.value = false
}

function getTopGoalOkrxs() {
  okrxDisplayStore().get({
    params: {
      okrx_displayable_type: 'organization',
      okrx_displayable_id: currentOrganizationId.value,
      type: OkrxDisplayType.TopGoalOkr,
      eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
    },
    use_fetch_history: true
  })
}

function getMultipleOkrxs() {
  okrxDisplayStore().get({
    params: {
      okrx_displayable_type: 'organization',
      okrx_displayable_id: currentOrganizationId.value,
      type: OkrxDisplayType.MultipleScoreboardReference,
      eager_loads: ['okrx.okrxEntries', 'okrx.okrxWaypoints'],
    },
    // use_fetch_history: true
  })
}

function create() {
  userBrainstorm.value?.focusCreate()
}

onMounted(() => {
  // Initial load
  updateActiveHuddle();
  getTopGoalOkrxs()
  getMultipleOkrxs()

  const currentScrollPosition = window.scrollY;

  setTimeout(() => {
    isActiveHuddleLoad.value = true
    nextTick(() => {
      window.scrollTo(0, currentScrollPosition);
    });
  }, 1000)

  // Run OKRx Scoreboard explainer once per org (never in GoTeam)
  nextTick(() => {
    scoreboardExplainerRef.value?.start()
  })

  const savedOptions = Cookies.get(`widget_scoreboards_types_${currentOrganizationId.value}`)
  if (savedOptions) {
    selectedOptions.value = JSON.parse(savedOptions)
  }

  // scoreboards date filter toggle
  const savedDateFilterAvailability = Cookies.get(`widget_scoreboards_enable_date_filter_${currentOrganizationId.value}`) == 'true'
  if (savedDateFilterAvailability) {
    setDateCoverage.value = savedDateFilterAvailability
  }

  window.addEventListener(PREBUILT_EXPLAINER_OPEN_EVENT, handleOpenPrebuiltExplainer as EventListener)

})

onBeforeUnmount(() => {
  window.removeEventListener(PREBUILT_EXPLAINER_OPEN_EVENT, handleOpenPrebuiltExplainer as EventListener)
})


watch(() => selectedOptions.value, (val) => {
  setTimeout(() => {
    Cookies.set(`widget_scoreboards_types_${currentOrganizationId.value}`, JSON.stringify(val), { expires: 365 })
  }, 100);
}, { deep: true, immediate: true })


watch(() => setDateCoverage.value, (val: boolean) => {
  setTimeout(() => {
    Cookies.set(`widget_scoreboards_enable_date_filter_${currentOrganizationId.value}`, val.toString(), { expires: 365 })
  }, 100);
}, { deep: true, immediate: true })

watch(() => selectedOptions.value.multiple, (val) => {
  if (!val) {
    view.value = 'single-scoreboard'
  }
}, { deep: true, immediate: true })



</script>


<style scoped lang="scss">
.accordion-body {
  display: none;
}

.accordion-body.active {
  display: block;
}
</style>