<template>
  <div v-if="isLoaded">
    <!-- Overview -->
    <InsightOverview :one-on-one="oneOnOne" :ai-insights="aiInsights" :oneOnOneUser="authOneOnOneUser" />

    <!-- Emotional Reflection -->
    <EmotionalReflection :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
      :oneOnOneUser="authOneOnOneUser" />

    <!-- Non-Violent Comm.-->
    <NvcGuide :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session" :oneOnOneUser="authOneOnOneUser" />

    <!-- Individual OKRx Scoreboard.-->
    <OkrxOverview :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session" :oneOnOneUser="authOneOnOneUser" />

    <!-- Key focus areas.-->
    <div class="border-b py-5">
      <div class="flex items-center mb-2">
        <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Key Focus Areas
      </div>

      <div>
        <KeyFocusAreas :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session" :oneOnOneUser="authOneOnOneUser" />
      </div>
    </div>

    <!-- Suggested Discussion Topics & Questions.-->
    <SuggestedDiscussionTopics :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session" :oneOnOneUser="authOneOnOneUser" />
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
import InsightOverview from './components/InsightOverview.vue';
import EmotionalReflection from './components/EmotionalReflection.vue';
import NvcGuide from './components/NvcGuide.vue';
import OkrxOverview from './components/OkrxOverview.vue';
import SuggestedDiscussionTopics from './components/SuggestedDiscussionTopics/index.vue';
import KeyFocusAreas from './components/KeyFocusAreas/index.vue'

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
    },
  })
  .then(() => {
    isLoaded.value = true
  })
}

onMounted(() => {
  fetch()
})

</script>