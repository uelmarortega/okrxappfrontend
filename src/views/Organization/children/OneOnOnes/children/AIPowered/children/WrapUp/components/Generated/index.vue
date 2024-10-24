<template>

  <!-- ADD CONDITION FOR EACH PARTICIPANT VIEW -->

  <div v-if="isLoaded">
    <!-- Agenda FOR LEADER ONLY-->
    <Agenda class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :oneOnOneUser="authOneOnOneUser" />

    <!-- Topics Discussed FOR MEMBER ONLY -->
    <TopicsDiscussed class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Key Insights FOR BOTH -->
    <KeyInsights class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Clear Path FOR BOTH -->
    <ClearPath class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Next Steps FOR BOTH-->
    <NextSteps class="border-b py-5" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

  </div>
  <LoaderPlaceholder v-else />
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { authStore } from '@/stores/auth';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Agenda from './components/Agenda.vue'
import ClearPath from './components/ClearPath.vue'
import KeyInsights from './components/KeyInsights.vue';
import NextSteps from './components/NextSteps.vue';
import TopicsDiscussed from './components/TopicsDiscussed.vue';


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