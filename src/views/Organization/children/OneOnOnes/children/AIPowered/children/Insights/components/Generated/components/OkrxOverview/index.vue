<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
          Individual OKRx Scoreboard Overview
        </div>
      </div>
    </div>

    <div class="text-base">
      <Item class="mb-5" v-for="ai_insight in okrxAiInsights" :aiInsight="ai_insight" :oneOnOneUser="oneOnOneUser" :key="ai_insight.content" />
    </div>
  </div>
</template>
 
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// relative components
import Item from './components/Item/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  aiInsights: {
    type: Array as PropType<AiInsight[]>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  }
})

// Initialize form and isEditing for each ai_insight
const okrxAiInsights = computed(() => {
  return props.aiInsights.filter((i) => i.type == AiInsightType.OkrxOverview)
})
</script>
