<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Way
          Forward and Team Member's Commitment
        </div>
      </div>
    </div>

    <!-- Content Display or Edit Mode -->
    <div class="mt-1">
      <div class="mb-2">Next Steps:</div>
      <ol class="list-disc">
        <ol class="list-disc pl-10">
          <li v-for="(item, index) in teamMemberNextSteps" :key="index" class="text-base">
            <div>
              {{ item }}
            </div>
          </li>
        </ol>
      </ol>
    </div>
    <div class="mt-1">
      <div class="mb-2">Leadership Commitments:</div>
      <ol class="list-disc">
        <ol class="list-disc pl-10">
          <li v-for="(item, index) in leaderCommitments" :key="index" class="text-base">
            <div>
              {{ item }}
            </div>
          </li>
        </ol>
      </ol>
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
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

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
  props.aiInsights.find((i) => i.type == AiInsightType.WayForwardAndTeamMembersCommitments)
)
const content = computed(() => {
  return JSON.parse(aiInsight.value?.content || '{}')
})
const teamMemberNextSteps = computed(() => content.value?.team_member_next_steps || [])
const leaderCommitments = computed(() => content.value?.leader_commitment || [])
</script>
