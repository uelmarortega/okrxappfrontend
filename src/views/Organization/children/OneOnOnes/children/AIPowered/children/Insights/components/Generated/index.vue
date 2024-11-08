<template>

  <div v-if="isLoaded">
    <!-- Overview -->
    <InsightOverview class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Emotional Reflection -->
    <EmotionalReflection class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Non-Violent Comm.-->
    <NvcGuide class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Individual OKRx Scoreboard.-->
    <OkrxOverview class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Key focus areas.-->
    <KeyFocusAreas class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Suggested Discussion Topics & Questions.-->
    <SuggestedDiscussionTopics class="py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser"
      :class="{ 'border-b': (authOneOnOneUser?.role === OneOnOneUserRole.Leader || usePermission().isAdmin()) && authOneOnOneUser?.role !== OneOnOneUserRole.Member }" />

    <!-- Coaching Log Overview -->
    <CoachingLogOverview class="py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser"
      v-if="(authOneOnOneUser?.role === OneOnOneUserRole.Leader || usePermission().isAdmin()) && authOneOnOneUser?.role !== OneOnOneUserRole.Member" />
  </div>
  <LoaderPlaceholder v-else />
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// utils
import usePermission from '@/composables/usePermission'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { authStore } from '@/stores/auth';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import InsightOverview from './components/InsightOverview.vue';
import EmotionalReflection from './components/EmotionalReflection.vue';
import NvcGuide from './components/NvcGuide.vue';
import OkrxOverview from './components/OkrxOverview.vue';
import SuggestedDiscussionTopics from './components/SuggestedDiscussionTopics/index.vue';
import KeyFocusAreas from './components/KeyFocusAreas/index.vue'
import CoachingLogOverview from './components/CoachingLogOverview.vue';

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
const aiInsights = computed(() => aiInsightStore().entries.filter(i => i.ai_insightable_id === props.session?.session_id && i.ai_insightable_type === 'session'))
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.user_id === authStore().user?.user_id))

// functions
function fetch() {
  aiInsightStore().get({
    params: {
      ai_insightable_id: props.session?.session_id,
      ai_insightable_type: 'session',
      not_paginated: true
    },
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