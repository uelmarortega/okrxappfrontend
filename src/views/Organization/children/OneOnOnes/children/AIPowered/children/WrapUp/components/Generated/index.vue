<template>
  <div>
    <!-- ADD CONDITION FOR EACH PARTICIPANT VIEW -->
    <div v-if="isLoaded">
      <div v-if="authOneOnOneUser?.role == OneOnOneUserRole.Leader && session.post_meeting_template == SessionPostMeetingTemplate.Urgent">
        <TeamMemberAreasForImprovement
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
        <ActionsTaken
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
        <WayForwardAndTeamMembersCommitments
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
        <SupportResourcesNeeded
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
        <TimelinesAndFollowUps
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
      </div>
      <div v-else>
        <!-- Topics Discussed FOR MEMBER ONLY -->
        <TopicsDiscussed
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <!-- Key Insights FOR BOTH -->
        <KeyInsights
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <ActionItems
          v-if="authOneOnOneUser?.role == OneOnOneUserRole.Member"
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <OkrxScoreboardInsights
          v-if="authOneOnOneUser?.role == OneOnOneUserRole.Member"
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <!-- Clear Path FOR BOTH -->
        <ClearPath
          v-if="
            (authOneOnOneUser?.role === OneOnOneUserRole.Leader || usePermission().isAdmin()) &&
            authOneOnOneUser?.role !== OneOnOneUserRole.Member
          "
          class="border-b py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <!-- Next Steps FOR BOTH-->
        <NextSteps
          v-if="
            (authOneOnOneUser?.role === OneOnOneUserRole.Leader || usePermission().isAdmin()) &&
            authOneOnOneUser?.role !== OneOnOneUserRole.Member
          "
          class="py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />

        <MotivationAndEncouragement
          v-if="authOneOnOneUser?.role == OneOnOneUserRole.Member"
          class="py-5"
          :one-on-one="oneOnOne"
          :ai-insights="aiInsights"
          :session="session"
          :oneOnOneUser="authOneOnOneUser"
        />
      </div>
    </div>
    <LoaderPlaceholder v-else />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'

// utils
import usePermission from '@/composables/usePermission'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import ClearPath from './components/ClearPath.vue'
import KeyInsights from './components/KeyInsights.vue'
import NextSteps from './components/NextSteps.vue'
import TopicsDiscussed from './components/TopicsDiscussed.vue'
import OkrxScoreboardInsights from './components/OkrxScoreboardInsights.vue'
import ActionItems from './components/ActionItems.vue'
import MotivationAndEncouragement from './components/MotivationAndEncouragement.vue'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'
import SessionPostMeetingTemplate from '@/enum/modules/session/SessionPostMeetingTemplate'
import TeamMemberAreasForImprovement from './components/TeamMemberAreasForImprovement.vue'
import ActionsTaken from './components/ActionsTaken.vue'
import WayForwardAndTeamMembersCommitments from './components/WayForwardAndTeamMembersCommitments.vue'
import SupportResourcesNeeded from './components/SupportResourcesNeeded.vue'
import TimelinesAndFollowUps from './components/TimelinesAndFollowUps.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const isLoaded = ref(false)

// computed
const aiInsights = computed(() =>
  aiInsightStore().entries.filter(
    (i) => i.ai_insightable_id === props.session?.session_id && i.ai_insightable_type === 'session'
  )
)
const authOneOnOneUser = computed(() =>
  oneOnOneUserStore().entries.find(
    (i) =>
      i.one_on_one_id === props.oneOnOne.one_on_one_id && i.user_id === authStore().user?.user_id
  )
)

// functions
function fetch() {
  aiInsightStore()
    .get({
      params: {
        ai_insightable_id: props.session?.session_id,
        ai_insightable_type: 'session',
        not_paginated: true
      }
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  await aiInsightStore().listen(props.session?.session_id, 'session')

  fetch()
})
</script>
