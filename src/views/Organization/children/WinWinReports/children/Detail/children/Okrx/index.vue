<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:border-gray-600 dark:bg-black-700" :class="{ absolute: !isExport }">
    <div class="border-b p-3 flex dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">OKRx and Scoreboards</div>
      <div class="ml-auto" v-if="currentSession && winWinReport.facilitator_id == authStore().user_id">
        <Button v-if="!sessionMeta?.scoreboard_ai_insights_status" size="sm" @click="generateAiInsights">
          <Fa :icon="['fal', 'wand-sparkles']" class="mr-1" /> Generate AI Insights
        </Button>
        <div v-else-if="sessionMeta?.scoreboard_ai_insights_status == 'in-progress'" class="animate-pulse text-sm">
          <Fa :icon="['fal', 'wand-sparkles']" class="mr-1" /> Generating AI Insights...
        </div>
      </div>
    </div>
    <div class="relative flex-1 flex">
      <div class="flex-1 border-r flex flex-col dark:border-r-gray-600">
        <div class="border-b p-3 font-semibold dark:border-b-gray-600 dark:text-black-400">{{ user?.profile?.first_name }}'s Scoreboards</div>
        <div class="grow relative">
          <PerfectScrollbar class="w-full h-full p-4" :class="{ '!absolute': !isExport }">
            <Brainstorm
              ref="brainstorm"
              :query="okrxQuery"
              :okrxable-id="winWinReport.user_id"
              okrxable-type="user"
              isIncludeRetired
              isXFactorAiInsightsDisplayed
            />
          </PerfectScrollbar>
        </div>
      </div>
      <div class="flex-1 border-r flex flex-col dark:border-r-gray-600">
        <div class="border-b p-3 font-semibold dark:border-b-gray-600 dark:text-black-400">Team Scoreboards</div>
        <div class="grow relative">
          <InfiniteScroll
            :query="huddleQuery"
            :store="huddleStore()"
            identifierField="huddle_id"
            class="w-full h-full"
            :class="{ '!absolute': !isExport }"
          >
            <template v-slot:body="item">
              <!-- item -->
              <Huddle class="mb-4" :huddle="item" :win-win-report="winWinReport" />
            </template>
          </InfiniteScroll>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { format, parseISO } from 'date-fns'
import { computed, watch, type PropType } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { userStore } from '@/stores/user'
import { huddleStore } from '@/stores/huddle/huddle'
import { sessionStore } from '@/stores/session/session';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { okrxStore } from '@/stores/okrx/okrx';
import { authStore } from '@/stores/auth'

// enums
import Model from '@/enum/modules/Model';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import Huddle from './components/Huddle.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  }
})

const route = useRoute()

// computed
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id == Number(route.params.win_win_report_id) &&
      i.sessionable_type === Model.WinWinReport
  )
)
const sessionMeta = computed(() => currentSession.value?.meta)
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.winWinReport.user_id)
)
const okrxQuery = computed(() => ({
  include_retired: true,
  date_range: {
    from: format(parseISO(props.winWinReport.period_start_date), 'yyyy-MM-dd'),
    to: format(parseISO(props.winWinReport.period_end_date), 'yyyy-MM-dd')
  }
}))
const huddleQuery = computed(() => ({
  member_user_id: props.winWinReport.user_id,
  user_id: props.winWinReport.user_id,
  eager_loads: ['limitedHuddleUsers.user.profile'],
  per_page: 2
}))

// functions
function generateAiInsights() {
  winWinReportStore().generateScoreboardAiInsights(props.winWinReport.win_win_report_id, currentSession.value?.session_id as number)
}
function fetchAiInsights() {
  aiInsightStore()
    .get({
      params: {
        ai_insightable_id: currentSession.value?.session_id,
        ai_insightable_type: 'session',
        type: AiInsightType.OkrxOverview,
        not_paginated: true
      },
      use_fetch_history: true
    })
}

watch(() => currentSession.value?.meta?.scoreboard_ai_insights_status, () => {
  if (currentSession.value?.meta?.scoreboard_ai_insights_status === 'completed') {
    fetchAiInsights()
  }
}, { immediate: true })
watch(() => currentSession.value, () => {
  okrxStore().setCurrentSession(currentSession.value)
}, { immediate: true })
</script>
