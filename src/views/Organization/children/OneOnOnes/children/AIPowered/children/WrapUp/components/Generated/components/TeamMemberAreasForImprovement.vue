<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Areas for Improvement
        </div>
      </div>
    </div>

    <!-- Content Display or Edit Mode -->
    <ol class="list-disc mt-1">
      <ol class="list-disc pl-10">
        <li v-for="(item, index) in areasFormImprovement" :key="index" class="text-base">
          <div>
            {{ item }}
          </div>
        </li>
      </ol>
    </ol>
  </div>


</template>

<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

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

// Computed properties
const aiInsight = computed(() =>
  props.aiInsights.find((i) => i.type == AiInsightType.TeamMemberAreasForImprovement)
)
const areasFormImprovement = computed(() => {
  const areas = JSON.parse(aiInsight.value?.content || '{}')

  return areas.areas_for_improvement || []
})
</script>
