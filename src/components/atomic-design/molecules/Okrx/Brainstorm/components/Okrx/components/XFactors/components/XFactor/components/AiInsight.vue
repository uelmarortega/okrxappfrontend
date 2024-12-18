<template>
  <div v-if="content" class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] my-3">
    <div>
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" />
    </div>
    <div>
      <div class="font-semibold">AI Coach</div>

      <div class="whitespace-pre-line">
        {{
          authOneOnOneUser?.role == OneOnOneUserRole.Member
            ? content?.team_member_insight
            : content?.leader_insight
        }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// composables
import Model from '@/enum/modules/Model'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { okrxStore } from '@/stores/okrx/okrx'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// computed
const session = computed(() => okrxStore().currentSession)
const authOneOnOneUser = computed(() =>
  session.value?.sessionable_type == Model.OneOnOne
    ? useOneOnOne().getAuthOneOnOneUser(session.value?.sessionable_id)
    : null
)
const aiInsight = computed(() =>
  aiInsightStore().entries.find((i) => {
    if (i.type == AiInsightType.OkrxOverview) {
      const content = JSON.parse(i.content)

      return (
        i.ai_insightable_id == session.value?.session_id &&
        i.ai_insightable_type == 'session' &&
        content?.okrx_id == props.okrx.okrx_id
      )
    }

    return false
  })
)
const content = computed(() => (aiInsight.value ? JSON.parse(aiInsight.value.content) : null))
</script>
