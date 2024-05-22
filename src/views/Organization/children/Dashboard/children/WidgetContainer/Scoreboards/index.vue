<template>
  <div>
    <Accordion title="OKRx Scoreboard">
      <div class="space-y-2 bg-white rounded">
        <div class="flex">
          <div class="w-[30%] pr-4 border-r">
            <div class="">
              <AccordionScoreboard title="By Individual" :description="'OKRx Scoreboard User'" :item="1">
                <div class="space-y-4">
                  <div class="flex">
                    <ScoreboardUser :current_member="current_member" />
                  </div>
                </div>
              </AccordionScoreboard>
            </div>
            <div class="border-b my-3"></div>
            <div>
              <AccordionScoreboard title="By Huddle Group" :item="huddleLength"
                :description="'List of huddles you belong to'">
                <div class="space-y-4">
                  <div class="p-3" v-if="isLoading">
                    <LoaderPlaceholder />
                  </div>
                  <div>
                    <HuddleGroup :current_member="current_member" @huddle-count="huddleCount" @is-loading="checkLoading"
                      @huddle-selected="huddleSelected" />
                  </div>
                </div>
              </AccordionScoreboard>
            </div>
          </div>
          <div class="w-[70%] px-4 py-4">
            <div class="text-md mb-2">OKRx Scoreboards</div>
            <div class="flex mb-4 mt-2 text-gray-600 text-base">

              <div class="pr-4">
                <div class="flex items-center">
                  <Checkbox v-model="selectedOptions.reference" :value="true" :label="'Reference'" class="mr-4" />
                  <Checkbox v-model="selectedOptions.team" :value="true" :label="'Team'" class="mr-4" />
                  <Checkbox v-model="selectedOptions.individual" :value="true" :label="'Individual'" class="mr-4" />
                </div>
              </div>
            </div>
            <div v-if="isActiveHuddleLoad">
              <div class="py-4" v-show="selectedOptions.reference">
                <div>
                  <span class="text-sm"> Reference Scoreboards </span>
                </div>
                <!-- @vue-ignore -->
                <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle?.huddle_id" okrxDisplayableType="huddle"
                  :okrxDisplayType="OkrxDisplayType.Reference" />
              </div>

              <div class="border-t py-4" v-show="selectedOptions.team">
                <div>
                  <span class="text-sm"> Team Scoreboards </span>
                </div>
                <!-- @vue-ignore -->
                <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle?.huddle_id" okrxDisplayableType="huddle"
                  :okrxDisplayType="OkrxDisplayType.Team" />
              </div>

              <div class="border-t py-4" v-show="selectedOptions.individual">
                <div>
                  <span class="text-sm"> Individual Scoreboards </span>
                </div>
                <!-- @vue-ignore -->
                <OkrxDisplays class="mt-3" :okrxDisplayableId="activeHuddle?.huddle_id" okrxDisplayableType="huddle"
                  :okrxDisplayType="OkrxDisplayType.User" :ownerId="sessionStore().meta?.current_user_id" />
              </div>

              <div v-if="!selectedOptions.reference && !selectedOptions.team && !selectedOptions.individual"
                class="border text-gray-600 p-2 text-base text-center rounded">No scoreboard selected</div>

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
import { ref, type PropType, watch, onMounted } from 'vue';
import { Checkbox } from 'flowbite-vue'
import Cookies from 'js-cookie'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

//types
import type { User } from '@/types/User/User';
import type { Huddle } from '@/types/Huddle/Huddle';

// store
import { sessionStore } from '@/stores/session/session'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Accordion from '../components/Accordion.vue'
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'


// import RetiredOkrxs from './components/RetiredOKRx.vue'

// relative components
import AccordionScoreboard from './components/AccordionScoreboard.vue'
import ScoreboardUser from './components/User.vue'
import HuddleGroup from './components/HuddleGroup.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

const selectedOptions = ref({
  reference: true,
  team: true,
  individual: true
});

interface ActiveHuddle {
  huddle_id: number,
}
const huddleLength = ref()
const isLoading = ref(false)

const activeHuddle = ref<ActiveHuddle>()
const isActiveHuddleLoad = ref(false)


function huddleCount(item: any) {
  huddleLength.value = item
}

function checkLoading(loading: any) {
  isLoading.value = loading

  setTimeout(() => {
    isLoading.value = false
  }, 300)
}

function huddleSelected(huddle: any) {

  activeHuddle.value = huddle
  isActiveHuddleLoad.value = false
  setTimeout(() => {
    isActiveHuddleLoad.value = true
  }, 500)
}


onMounted(() => {
  const savedOptions = Cookies.get('widget_scoreboards_types')
  if (savedOptions) {
    selectedOptions.value = JSON.parse(savedOptions)
  }
})


watch(() => selectedOptions.value, (val) => {
  setTimeout(() => {
    Cookies.set('widget_scoreboards_types', JSON.stringify(val))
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