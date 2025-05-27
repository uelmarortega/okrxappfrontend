<template>
  <div>
    <div v-if="isLoaded" class="flex bg-white min-h-[200px] h-full border rounded-b relative dark:border-gray-600 dark:bg-black-700">
      <div class="w-[210px] border-r dark:border-r-gray-600">
        <div @click="view = option.label" :class="{ 'bg-gray-200 text-primary dark:text-white dark:bg-black-800/50': view === option.label }"
          class="border-b p-3 py-4 cursor-pointer text-base flex items-center space-x-1 dark:border-b-gray-600 dark:text-black-400"
          v-for="(option, index) in filteredInsightLabels" :key="index">
          <div class="w-6 flex justify-center">
            <Fa :icon="['fal', `${option.icon}`]" />
            <OKRxIcon :is-active="view === option.label" width="14" height="13" v-if="index === 3" />
            <CoachingLogIcon :is-active="view === option.label" v-if="index === 6" />
          </div>

          <span>{{ option.label }}</span>
        </div>
      </div>
      <div class="flex-1 p-4">
        <!-- Introduction -->
        <Introduction v-show="view == 'Introduction'" :one-on-one="oneOnOne" :ai-insights="aiInsights"
          :oneOnOneUser="authOneOnOneUser" :session="session" />

        <!-- Overview -->
        <InsightOverview v-show="view == 'AI Insights Overview'" :one-on-one="oneOnOne" :ai-insights="aiInsights"
          :oneOnOneUser="authOneOnOneUser" />

        <!-- Emotional Reflection -->
        <EmotionalReflection v-show="view == 'Emotional Reflection'" :one-on-one="oneOnOne" :ai-insights="aiInsights"
          :session="session" :oneOnOneUser="authOneOnOneUser" />

        <!-- Non-Violent Comm.-->
        <NvcGuide v-show="view == 'NVC Guide'" :one-on-one="oneOnOne" :ai-insights="aiInsights" :session="session"
          :oneOnOneUser="authOneOnOneUser" />

        <!-- Individual OKRx Scoreboard.-->
        <OkrxOverview v-show="view == 'OKRx Overview'" :one-on-one="oneOnOne" :ai-insights="aiInsights"
          :session="session" :oneOnOneUser="authOneOnOneUser" />

        <!-- Key focus areas.-->
        <KeyFocusAreas v-show="view == 'Key Focus Areas'" :one-on-one="oneOnOne" :ai-insights="aiInsights"
          :session="session" :oneOnOneUser="authOneOnOneUser" />

        <!-- Suggested Discussion Topics & Questions.-->
        <SuggestedDiscussionTopics v-show="view == 'Suggested Discussions'" :one-on-one="oneOnOne"
          :ai-insights="aiInsights" :session="session" :oneOnOneUser="authOneOnOneUser" />

        <!-- Coaching Log -->
        <CoachingLogOverview v-show="view == 'Coaching Log'" :one-on-one="oneOnOne" :session="session"
          :oneOnOneUser="authOneOnOneUser"
          v-if="(authOneOnOneUser?.role === OneOnOneUserRole.Leader || usePermission().isAdmin()) && authOneOnOneUser?.role !== OneOnOneUserRole.Member" />

      </div>
    </div>
    <LoaderPlaceholder v-else />
  </div>

</template>
<script lang="ts" setup>
// npm dependencies
import { computed, onMounted, ref, type PropType, watch } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';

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
import Introduction from '../../../../../AIPowered/children/Insights/components/Generated/components/Introduction.vue';
import InsightOverview from '../../../../../AIPowered/children/Insights/components/Generated/components/InsightOverview.vue';
import EmotionalReflection from '../../../../../AIPowered/children/Insights/components/Generated/components/EmotionalReflection.vue';
import NvcGuide from '../../../../../AIPowered/children/Insights/components/Generated/components/NvcGuide.vue';
import OkrxOverview from '../../../../../AIPowered/children/Insights/components/Generated/components/OkrxOverview/index.vue';
import KeyFocusAreas from '../../../../../AIPowered/children/Insights/components/Generated/components/KeyFocusAreas/index.vue';
import SuggestedDiscussionTopics from '../../../../../AIPowered/children/Insights/components/Generated/components/SuggestedDiscussionTopics/index.vue';
import CoachingLogOverview from '../../../../../AIPowered/children/Insights/components/Generated/components/CoachingLogOverview.vue'
import OKRxIcon from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'
import CoachingLogIcon from '@/components/atomic-design/atoms/icons/oneOnOne/coaching-outlined.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

// refs
const view = ref('AI Insights Overview')

const isLoaded = ref(false)

// computed
const aiInsights = computed(() => aiInsightStore().entries.filter(i => i.ai_insightable_id === props.session?.session_id && i.ai_insightable_type === 'session'))
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.user_id === authStore().user?.user_id))

const insightLabels = ref([
  { icon: 'message-lines', label: 'Introduction' }, 
  { icon: 'memo-pad', label: 'AI Insights Overview' },
  { icon: 'face-smile', label: 'Emotional Reflection' },
  { icon: 'handshake', label: 'NVC Guide' },
  { icon: '', label: 'OKRx Overview' },
  { icon: 'bullseye-arrow', label: 'Key Focus Areas' },
  { icon: 'comments', label: 'Suggested Discussions' },
  { icon: '', label: 'Coaching Log' }
]);

// Filtering logic
const filteredInsightLabels = computed(() => {
  return insightLabels.value.filter(option => {
    // Allow 'Coaching Log' only if the user is Leader or Admin, excluding Members
    if (option.label === 'Coaching Log' || option.label === 'Introduction') {
      return (
        authOneOnOneUser.value?.role === OneOnOneUserRole.Leader ||
        (usePermission().isAdmin() && authOneOnOneUser.value?.role !== OneOnOneUserRole.Member)
      );
    }
    return true; // Include all other options
  });
});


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

// Watch for template changes
watch(
  () => [props.session?.meta?.generated_template, props.session?.meta?.predefined_template],
  ([generatedTemplate, predefinedTemplate]) => {
    if (authOneOnOneUser.value?.role === OneOnOneUserRole.Member) {
      view.value = 'AI Insights Overview'
    } else {
      view.value = generatedTemplate || predefinedTemplate ? 'Introduction' : 'AI Insights Overview'
    }
  },
  { immediate: true }
)



onMounted(async () => {
  await aiInsightStore().listen(props.session?.session_id, 'session')

  fetch()
})
</script>