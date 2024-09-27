<template>
  <div class="border-b py-5">
    <div class="flex items-center mb-3 font-semibold">
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Individual OKRx Scoreboard
      Overview
    </div>

    <div class="text-base">
      <div class="mb-3" v-for="ai_insight in okrxAiInsights" :key="ai_insight.content?.okrx_id">
        <div class="mb-2 p-2 rounded bg-success/20 text-green-600 inline-block">
          <XFactor class="inline-block" /> {{ ai_insight.content?.name }}
        </div>
        <div>
          {{ oneOnOneUser?.role == OneOnOneUserRole.Member ? ai_insight.content?.team_member_insight : ai_insight.content?.leader_insight }}
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';
import XFactor from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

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
  },
})

// computed
const okrxAiInsights = computed(() => {
  return props.aiInsights.filter(i => i.type == AiInsightType.OkrxOverview).map(i => ({ ...i, content: i.content ? JSON.parse(i.content) : null}))
})
</script>