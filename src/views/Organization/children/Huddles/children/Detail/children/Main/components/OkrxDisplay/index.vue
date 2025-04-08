<template>
  <div>
    <div class="flex items-center">
      <div class="py-3 px-4">
        <div class="mb-1 dark:text-white">OKRx Scoreboards</div>
        <FilterByOwnership :scoreboardsDisplay="huddle.scoreboards_display" :huddleId="huddle.huddle_id" />
      </div>

      <div class="ml-auto px-4 z-20 relative flex items-center space-x-1">
        <Create :huddle="huddle" />
        <button class="text-base py-1 px-2 bg-white rounded border hover:text-primary hover:border-primary dark:bg-black-600 dark:text-white dark:hover:border-white"
          :class="{ 'border-primary text-primary dark:border-white': isOkrxDisplayExpand }" @click="expandOkrxDisplay"
          v-tippy="`${isOkrxDisplayExpand ? 'Collapse' : 'Expand'} Scoreboard`">
          <Fa :icon="['fal', 'arrow-right-to-line']" v-if="!isOkrxDisplayExpand" />
          <Fa :icon="['fal', 'arrow-left-to-line']" v-else />
        </button>
      </div>

    </div>

    <div class="p-4" v-if="displayReferenceScoreboards">
      <div>
        <span class="text-sm dark:text-black-400"> Reference Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Reference" />
    </div>

    <div class="border-t p-4 dark:border-t-gray-600" v-if="displaySubTeamReferenceScoreboards">
      <div>
        <span class="text-sm dark:text-black-400"> Sub-Team Reference Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.SubTeamReference" :ownerId="sessionStore().meta?.current_user_id" />
    </div>

    <div class="border-t p-4 dark:border-t-gray-600" v-if="displayTeamScoreboards">
      <div>
        <span class="text-sm dark:text-black-400"> Team Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Team" />
    </div>

    <SubTeamScoreboards :ownerId="sessionStore().meta?.current_user_id" :huddle-id="huddle.huddle_id"
      v-if="displayTeamScoreboards" />

    <div class="border-t p-4 dark:border-t-gray-600" v-if="displayIndividualScoreboards">
      <div>
        <span class="text-sm dark:text-black-400"> Individual Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.User" :ownerId="sessionStore().meta?.current_user_id" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'

// relative components
import Create from './components/Create/index.vue'
import SubTeamScoreboards from './components/SubTeamScoreboards.vue'
import FilterByOwnership from './components/FilterByOwnership.vue'

//types
import HuddleScoreboardsDisplay from '@/enum/modules/huddle/HuddleScoreboardsDisplay'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  isOkrxDisplayExpand: {
    type: Boolean
  }
})

const emits = defineEmits(['expandOkrxDisplay'])

const displayReferenceScoreboards = computed(() => {
  return props.huddle.scoreboards_display.includes(HuddleScoreboardsDisplay.ReferenceGoals)
})

const displaySubTeamReferenceScoreboards = computed(() => {
  return props.huddle.scoreboards_display.includes(HuddleScoreboardsDisplay.SubTeamReference)
})

const displayTeamScoreboards = computed(() => {
  return props.huddle.scoreboards_display.includes(HuddleScoreboardsDisplay.Team)
})

const displayIndividualScoreboards = computed(() => {
  return props.huddle.scoreboards_display.includes(HuddleScoreboardsDisplay.Individual)
})

function expandOkrxDisplay() {
  emits('expandOkrxDisplay')
}

</script>
