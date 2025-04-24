<template>
  <div v-if="!isGenerating">
    <div v-if="aiInsight" class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] dark:border-white">
      <div>
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
      </div>
      <div>
        <div class="font-semibold dark:text-white">AI Coaching</div>

        <div class="mb-4 dark:text-white">
          {{ aiCoaching }}
        </div>
        <div class="font-semibold dark:text-white">You can say:</div>
        <div class="dark:text-white">
          {{ leaderScript }}
        </div>
      </div>
    </div>
  </div>
  <div
    v-else
    class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] mt-3 items-center animate-pulse"
  >
    <LottieAnimation
      path="/json/ai_powered/ai-icon.json"
      :customClass="'!w-[2rem]'"
      :loop="true"
      :autoplay="true"
    />
    <div class="ml-3 dark:text-white">Generating AI Coaching...</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// custom types
import type { Session } from '@/types/Session/Session'
import { aiInsightStore } from '@/stores/ai/ai_insight'
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// common components
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const isGenerating = ref(false)

// computed
const aiInsight = computed(() =>
  aiInsightStore().entries.find(
    (i) =>
      i.ai_insightable_id == props.session.session_id &&
      i.ai_insightable_type == 'session' &&
      i.type == AiInsightType.TopChallengesAndOpportunitiesCoaching
  )
)
const aiCoaching = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value.content).ai_coaching
  }

  return
})
const leaderScript = computed(() => {
  if (aiInsight.value?.content) {
    return JSON.parse(aiInsight.value.content).leader_script
  }

  return
})

// functions
function generate() {
  if (!aiInsight.value) {
    isGenerating.value = true
    aiInsightStore()
      .generateAiInsight(
        props.session.session_id,
        'session',
        AiInsightType.TopChallengesAndOpportunitiesCoaching
      )
      .finally(() => {
        isGenerating.value = false
      })
  }
}

onMounted(() => {
  generate()
})
</script>