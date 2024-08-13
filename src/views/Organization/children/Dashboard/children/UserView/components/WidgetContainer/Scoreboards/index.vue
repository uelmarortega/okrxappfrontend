<template>
  <div>
    <Accordion title="OKRx Scoreboard">
      <div class="space-y-2 bg-white rounded">
        <div class="flex">
          <!-- <div class="w-[30%] pr-4 border-r">
            <div class="">
              <AccordionScoreboard title="By Individual" :description="'OKRx Scoreboard User'" :item="1">
                <div class="space-y-4">
                  <ScoreboardUser :current_member="current_member" />
                </div>
              </AccordionScoreboard>
            </div>
            <div class="border-b my-3"></div>
            <div>
              <AccordionScoreboard title="By Huddle Group" :item="huddleCount"
                :description="'List of huddles you belong to'">
                <div class="space-y-4">
                  <div class="p-3" v-if="isLoading">
                    <LoaderPlaceholder />
                  </div>
                  <div>
                    <div v-if="huddleItems.length === 0" class="border text-gray-600 p-2 text-base text-center">
                      No huddle group
                    </div>
                    <HuddleGroup :current_member="current_member" :huddleItems="huddleItems" :is-loading="isLoading"
                      :huddle-count="huddleCount" @huddle-selected="huddleSelected"
                      :on-load-huddle="activeHuddle?.huddle_id" v-else />
                  </div>
                </div>
              </AccordionScoreboard>
            </div>
          </div> -->
          <div class="w-full px-4 py-4">
            <!-- <pre>{{ activeHuddle }} </pre>
  <pre>{{ activeLocalStorageHuddle.huddle_id }}</pre> -->
            <div class="text-gray-600 text-base">

              <div class="flex justify-between">

                <div>
                  <HuddleGroupSelect :query="computedQuery" @isSelectedLoading="handleLoading"
                    @selectedHuddle="handleSelectedHuddle" />
                </div>

                <!-- <div class="scoreboard-selection">
                  <div class="flex items-center">
                    <Checkbox v-model="selectedOptions.reference" :value="true" :label="'Reference'" class="mr-4" />
                    <Checkbox v-model="selectedOptions.team" :value="true" :label="'Team'" class="mr-4" />
                    <Checkbox v-model="selectedOptions.individual" :value="true" :label="'Individual'" class="mr-4" />
                  </div>
                </div> -->
                <!-- <div class="hidden lg:hidden xl:inline 2xl:hidden scoreboard-selection">
                  <Checkbox v-model="selectedOptions.reference" :value="true" :label="'Reference'" class="mr-4" />
                  <Checkbox v-model="selectedOptions.team" :value="true" :label="'Team'" class="mr-4 my-1" />
                  <Checkbox v-model="selectedOptions.individual" :value="true" :label="'Individual'" class="mr-4" />
                </div> -->

                <button class="p-1 px-2 border rounded border-gray-400">
                  <Fa :icon="['fal', 'cog']" />
                </button>

              </div>


            </div>
            <div v-if="isActiveHuddleLoad || isSelectedLoading">
              <PerfectScrollbar class="h-full">
                <div class="py-4" v-show="selectedOptions.reference">
                  <div>
                    <span class="text-sm"> Reference Scoreboards </span>
                  </div>
                  <div v-if="activeHuddle === null" class="border text-gray-600 p-2 text-base text-center">
                    No huddle to fetch
                  </div>
                  <!-- @vue-ignore -->
                  <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                    :okrxDisplayType="OkrxDisplayType.Reference" v-else />
                </div>

                <div class="border-t py-4" v-show="selectedOptions.team">
                  <div>
                    <span class="text-sm"> Team Scoreboards </span>
                  </div>
                  <div v-if="activeHuddle === null" class="border text-gray-600 p-2 text-base text-center">
                    No huddle to fetch
                  </div>
                  <!-- @vue-ignore -->
                  <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                    :okrxDisplayType="OkrxDisplayType.Team" v-else />
                </div>

                <div class="border-t py-4" v-show="selectedOptions.individual">
                  <div>
                    <span class="text-sm"> Individual Scoreboards </span>
                  </div>
                  <div v-if="activeHuddle === null" class="border text-gray-600 p-2 text-base text-center">
                    No huddle to fetch
                  </div>
                  <!-- @vue-ignore -->
                  <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle" okrxDisplayableType="huddle"
                    :okrxDisplayType="OkrxDisplayType.User" :ownerId="current_member?.user_id" v-else />
                </div>

                <div v-if="!selectedOptions.reference && !selectedOptions.team && !selectedOptions.individual"
                  class="border text-gray-600 p-2 text-base text-center rounded">No scoreboard selected</div>
              </PerfectScrollbar>
            </div>

            <div v-else>
              <LoaderPlaceholder class="pt-4" />
            </div>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch, onMounted, nextTick, onBeforeUnmount } from 'vue';
import { Checkbox } from 'flowbite-vue'
import Cookies from 'js-cookie'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

//types
import type { User } from '@/types/User/User';

// store
import { huddleStore } from '@/stores/huddle/huddle';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'

// relative components
import AccordionScoreboard from './components/AccordionScoreboard.vue'
import ScoreboardUser from './components/User.vue'
import HuddleGroup from './components/HuddleGroup.vue'
import Accordion from '../../Accordion.vue'
import HuddleGroupSelect from './components/HuddleGroupSelect.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
})

const selectedOptions = ref({
  reference: true,
  team: true,
  individual: true
});

interface ActiveHuddle {
  huddle_id: number,
}

const isSelectedLoading = ref(false)
const activeHuddle = ref(null)
const isActiveHuddleLoad = ref(false)

const computedQuery = computed(() => {
  return {
    user_id: props.current_member.user_id, eager_loads: [
      'huddleUsers.user.profile',
      'huddleUsers.user.birdProfile',
      'huddleUsers.user.loveLanguage',
      'huddleUsers.user.latestUserLeave',
      'videoRoom',
      'todaysSession.stopwatch',
      'latestSession.stopwatch',
      'schedule',
      'department'
    ],
    eager_load_counts: [
      'unreadChats'
    ],
    use_fetch_history: true
  }
})


function handleLoading(isLoading: boolean) {
  isSelectedLoading.value = isLoading
}

function handleSelectedHuddle(huddle: any) {
  activeHuddle.value = huddle.huddle_id

  console.log("huddle::", huddle)
}

const updateActiveHuddle = () => {
  const storedHuddle = JSON.parse(localStorage.getItem('dashboard_active_huddle') || 'null');
  if (storedHuddle && storedHuddle.huddle_id !== activeHuddle.value) {
    activeHuddle.value = storedHuddle.huddle_id;
  }
}

onMounted(() => {

  // Initial load
  updateActiveHuddle();

  const currentScrollPosition = window.scrollY;

  setTimeout(() => {
    isActiveHuddleLoad.value = true
    nextTick(() => {
      isActiveHuddleLoad.value = true
      window.scrollTo(0, currentScrollPosition);
    });
  }, 1000)

  const savedOptions = Cookies.get('widget_scoreboards_types')
  if (savedOptions) {
    selectedOptions.value = JSON.parse(savedOptions)
  }
})


watch(() => selectedOptions.value, (val) => {
  setTimeout(() => {
    Cookies.set('widget_scoreboards_types', JSON.stringify(val), { expires: 365 })
  }, 100);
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