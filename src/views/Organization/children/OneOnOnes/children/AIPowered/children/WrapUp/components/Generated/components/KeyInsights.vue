<template>
  <!-- Overview -->
  <div :class="{ 'border-b py-5': route.name === 'one_on_one.ai_powered.insights' }">
    <div class="pb-3">
      <div class="mb-3">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
          Key Insights
        </div>
      </div>

      <div class="text-base" v-if="oneOnOneUser?.role == OneOnOneUserRole.Member">
        <div class="mb-3">
          Strengths:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.strengths" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          Opportunities:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.opportunities" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
      <div v-else class="text-base">
        <div class="mb-3">
          Performance:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.performance" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          Morale:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.morale" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          OKRx Scoreboard Insights:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.okrx_scoreboard_insights" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="mb-3">
          Additional Information:
          <ul class="list-disc pl-10">
            <li v-for="(item, index) in keyInsight.morale" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue'
import { useRoute } from 'vue-router'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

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
  }
})

const route = useRoute()

// computed
const aiInsight = computed(() => props.aiInsights.find((i) => i.type == AiInsightType.KeyInsights))
const keyInsight = computed(() => {
  return JSON.parse(aiInsight.value?.content || '')
})
</script>
