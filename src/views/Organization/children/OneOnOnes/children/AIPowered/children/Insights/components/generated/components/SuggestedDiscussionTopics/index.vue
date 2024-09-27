<template>
  <div class="border-b py-5">
    <div class="flex items-center mb-3">
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Suggested Discussion Topics &
      Questions
    </div>
    
    <FocusArea v-if="focusArea1" :focus-area="focusArea1" :oneOnOneUser="oneOnOneUser" />
    <FocusArea v-if="focusArea2" :focus-area="focusArea2" :oneOnOneUser="oneOnOneUser" />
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
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// relative components
import FocusArea from './components/FocusArea.vue'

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
const aiInsight = computed(() => {
  return props.aiInsights.find(i => i.type == AiInsightType.FocusArea)
})
const insightContent = computed(() => {
  return aiInsight.value?.content ? JSON.parse(aiInsight.value.content) : null
})
const focusArea1 = computed(() => {
  return insightContent.value?.focus_area_1
})
const focusArea2 = computed(() => {
  return insightContent.value?.focus_area_2
})
</script>