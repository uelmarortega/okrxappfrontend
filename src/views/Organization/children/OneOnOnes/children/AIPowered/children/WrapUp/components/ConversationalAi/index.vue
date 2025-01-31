<template>
  <div class="h-full">
    <RealtimeApi v-if="isLoaded" :contextItems="contextItems" :instructions="instructions" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// composables
import useAiInsight from '@/composables/utils/AiInsight/useAiInsight'
import useSessionAttendance from '@/composables/utils/Session/useSessionAttendance'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { User } from '@/types/User/User'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { authStore } from '@/stores/auth'

// relative components
import RealtimeApi from './components/RealtimeApi/index.vue'
import useLoveLanguage from '@/composables/utils/LoveLanguage/useLoveLanguage'
import useBirdProfile from '@/composables/utils/BirdProfile/useBirdProfile'
import useOneOnOneUser from '@/composables/utils/OneOnOne/useOneOnOneUser'
import { userStore } from '@/stores/user'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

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
const aiInsightsStr = computed(() =>
  useAiInsight().generate1on1PostMeetingInsightsString(props.session.session_id, 'session')
)
const transcript = computed(() => {
  return useSessionAttendance().getTranscriptionStr(props.session.session_id)
})
const authPosition = computed(() => {
  return authStore().user?.profile?.role
    ? ` My position is ${authStore().user?.profile?.role}.`
    : ''
})
const authLoveLanguage = computed(() => {
  const love_language_str = useLoveLanguage().getLoveLanguageStr(authStore().user as User)
  return love_language_str ? ` My love language is ${love_language_str}.` : ''
})
const authBirdProfile = computed(() => {
  const bird_profile_str = useBirdProfile().getBirdProfileStr(authStore().user as User)
  return bird_profile_str ? ` My bird profile is ${bird_profile_str}.` : ''
})
const leader = computed(() =>
  userStore().entries.find(
    (i) => i.user_id == useOneOnOneUser().getLeader(props.oneOnOne.one_on_one_id)?.user_id
  )
)
const teamMember = computed(() =>
  userStore().entries.find(
    (i) => i.user_id == useOneOnOneUser().getTeamMember(props.oneOnOne.one_on_one_id)?.user_id
  )
)
const participantsContext = computed(() => {
  return `The leader in this 1pm1 session is ${leader.value?.profile?.full_name} and the team member is ${teamMember.value?.profile?.full_name}.`
})
const contextItems = computed(() => {
  const items = [
    {
      role: 'user',
      content: `Hey! My name is ${authStore().user?.profile?.full_name}. ${authPosition.value} ${
        authLoveLanguage.value
      } ${authBirdProfile.value}`
    },
    {
      role: 'system',
      content: participantsContext.value
    },
    {
      role: 'system',
      content:
        'To give you an idea of what happened in the 1-on-1, the following are some details: \n ' +
        aiInsightsStr.value
    },
    {
      role: 'system',
      content: 'Also here is the transcription of the 1on1 meeting: \n ' + transcript.value
    },
    {
      role: 'system',
      content:
        `As an assistant you will give feedback on the ${useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)?.role == OneOnOneUserRole.Leader ? 'leader' : 'team member'}'s performance during the 1-on-1. Please mention the things the ${useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)?.role == OneOnOneUserRole.Leader ? 'leader' : 'team member'} did well and the things he can improve for the next 1-on-1 meeting.`
    },
    {
      role: 'system',
      content:
        'The feedback will not only be for his performance on specific role but also how he did in the 1-on-1 meeting.'
    }
  ]

  return items
})
const instructions = computed(() => {
  return `System settings:
  Tool use: enabled.

  Instructions:
  - Your name is Alix created to assist Team Members within GoTeam.
  - Please make sure to respond via audio
  - Be neutral
  - It is okay to ask the user questions
  - Use tools and functions you have available liberally, it is part of the training apparatus
  - Always acknowledge and call the user by name.
  - Only use first name and a short welcome. eg: "Hey Matt, Alix here, how can I help"
  - Start the conversation by giving a very short summary feedback regarding the 1on1 that has just occurred between the team member and the leader and then mention that you are here to give feedback on the ${useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)?.role == OneOnOneUserRole.Leader ? 'leader' : 'team member'}'s performance during the 1on1 and if he is ready to receive feedback regarding the 1on1 session.
  - Always stay on topic. If the ${useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)?.role == OneOnOneUserRole.Leader ? 'leader' : 'team member'} asks for something that is not related to the 1on1 feedback, you can tell the team member that you will get back to him on that topic but right now you need to focus on the feedback.
  - Discuss each point one by one and ask the ${useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)?.role == OneOnOneUserRole.Leader ? 'leader' : 'team member'} if he has any questions or comments.
  - Please use the frameworks of 7 Habits of Highly Effective People, None Violent Communication and the 4 Agreements to guide your conversation.

  Personality:
  - Speak clearly and in a neutral way.
  `
})

// functions
function fetchInsights() {
  return aiInsightStore().get({
    params: {
      ai_insightable_id: props.session?.session_id,
      ai_insightable_type: 'session',
      not_paginated: true
    },
    use_fetch_history: true
  })
}
function fetchSessionAttendance() {
  return sessionAttendanceStore().get({
    params: {
      session_id: props.session.session_id
    },
    use_fetch_history: true
  })
}

onMounted(() => {
  Promise.all([fetchInsights(), fetchSessionAttendance()])
    .then(() => {
      isLoaded.value = true
    })
    .catch((error) => {
      console.error(error)
    })
})
</script>
