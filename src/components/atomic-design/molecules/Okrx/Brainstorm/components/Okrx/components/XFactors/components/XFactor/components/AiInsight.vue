<template>
  <div v-if="content" class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] mt-3 dark:border-white">
    <div>
      <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
    </div>
    <div>
      <div class="flex items-center mb-2">
        <div class="font-semibold dark:text-white">AI Coach</div>
        <EditModal class="ml-auto" v-if="role && aiInsight" :aiInsight="aiInsight" :role="role" />
      </div>

      <div class="whitespace-pre-line dark:text-white">
        {{
          role == OneOnOneUserRole.Member ? content?.team_member_insight : content?.leader_insight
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
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { okrxStore } from '@/stores/okrx/okrx'
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { authStore } from '@/stores/auth'

// module components
import EditModal from '@/views/Organization/children/OneOnOnes/children/AIPowered/children/Insights/components/Generated/components/OkrxOverview/components/Item/components/EditModal.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// computed
const session = computed(() => okrxStore().currentSession)
const role = computed(() => {
  if (session.value?.sessionable_type == Model.OneOnOne) {
    return useOneOnOne().getAuthOneOnOneUser(session.value?.sessionable_id)?.role
  } else if (session.value?.sessionable_type == Model.WinWinReport) {
    return winWinReportStore().entries.find(
      (i) => i.win_win_report_id == session.value?.sessionable_id
    )?.user_id == authStore().user_id
      ? OneOnOneUserRole.Member
      : OneOnOneUserRole.Leader
  }

  return null
})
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
