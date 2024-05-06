<template>
  <div>
    <div class="flex items-center">
      <div class="py-3 px-4">OKRx Scoreboards</div>
      <div class="ml-auto px-4 z-20 relative">
        <Create :huddle="huddle" />
      </div>
    </div>

    <div class="p-4">
      <div>
        <span class="text-sm"> Reference Scoreboards </span>
      </div>
      <OkrxDisplays
        class="mt-3"
        :okrxDisplayableId="huddle.huddle_id"
        okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Reference"
      />
    </div>

    <div class="border-t p-4">
      <div>
        <span class="text-sm"> Team Scoreboards </span>
      </div>
      <OkrxDisplays
        class="mt-3"
        :okrxDisplayableId="huddle.huddle_id"
        okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Team"
      />
    </div>
    <SubTeamScoreboards :ownerId="sessionStore().meta?.current_user_id" :huddle-id="huddle.huddle_id"/> 
    <div class="border-t p-4">
      <div>
        <span class="text-sm"> Individual Scoreboards </span>
      </div>
      <OkrxDisplays
        class="mt-3"
        :okrxDisplayableId="huddle.huddle_id"
        okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.User"
        :ownerId="sessionStore().meta?.current_user_id"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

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

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})
</script>
