<template>
  <div class="border-b py-5">
    <div class="flex items-center mb-3 font-semibold">
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Emotional Reflection
    </div>

    <div class="text-base">
      <div class="flex gap-4">
        <div class="bg-gradient-to-r from-yellow-300 to-orange-500 rounded-md p-4 w-1/2">
          <span class="bg-[#f0f0f0] text-yellow-300 text-sm font-semibold rounded px-2 py-1 mb-3">
            Release Word
          </span>
          <h2 class="text-xl font-semibold my-3 text-white">{{ session.meta?.release_word }}</h2>
          <div class="flex text-base text-white space-x-2">
            <span class="text-white text-md">
              <Fa :icon="['fal', 'lightbulb-on']" />
            </span>

            <p>{{ releaseWordReflection }}</p>
          </div>
        </div>
        <div class="bg-gradient-to-r from-blue-400 to-blue-700 rounded-md p-4 w-1/2">
          <span class="bg-[#f0f0f0] text-blue-400 text-sm font-semibold rounded px-2 py-1 mb-3">
            Power Word
          </span>
          <h2 class="text-xl font-semibold my-3 text-white">{{ session.meta?.power_word }}</h2>
          <div class="flex text-base text-white space-x-2">
            <span class="text-white text-md">
              <Fa :icon="['fal', 'lightbulb-on']" />
            </span>

            <p>{{ powerWordReflection }}</p>
          </div>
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
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session';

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
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.aiInsights.find(i => i.type == AiInsightType.MemberEmotionalReflection)
  } else {
    return props.aiInsights.find(i => i.type == AiInsightType.LeaderEmotionalReflection)
  }
})
const releaseWordReflection = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value?.content).release_word
  }
  return
})
const powerWordReflection = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value?.content).power_word
  }
  return
})
</script>