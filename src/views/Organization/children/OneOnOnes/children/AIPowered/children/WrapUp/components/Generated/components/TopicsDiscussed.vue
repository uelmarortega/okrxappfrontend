<template>
  <!-- Overview -->
  <div :class="{ 'border-b py-5': route.name === 'one_on_one.ai_powered.insights' }">
    <div class="pb-3">
      <div class="mb-3">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Topics
          Discussed
        </div>
      </div>

      <!-- Content Display or Edit Mode -->
      <div class="text-base">
        <ul class="list-disc pl-10">
          <li v-for="(topic, index) in discussedTopics" :key="index">
            {{ topic }}
          </li>
        </ul>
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
const aiInsight = computed(() =>
  props.aiInsights.find((i) => i.type == AiInsightType.TopicsDiscussed)
)
const discussedTopics = computed(() => {
  const content = JSON.parse(aiInsight.value?.content || '') || []
  const topics = props.oneOnOneUser?.role == OneOnOneUserRole.Member ? content?.member : content?.leader

  return topics || []
})
</script>
