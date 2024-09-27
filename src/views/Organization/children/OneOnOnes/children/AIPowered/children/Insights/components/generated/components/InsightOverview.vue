<template>
  <!-- Overview -->
  <div class="border-b py-5">
    <div class="flex items-center mb-3 font-semibold">
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> AI Insights Overview
    </div>

    <div class="text-base">
      {{ aiInsight?.content }}
    </div>
  </div>
</template>
<script lang="ts" setup>
import AiInsightType from '@/enum/modules/ai/AiInsightType';
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import { computed, type PropType } from 'vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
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
const aiInsight = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type == AiInsightType.MemberOverview)
  } else {
    return props.aiInsights.find(i => i.type == AiInsightType.LeaderOverView)
  }
})
</script>