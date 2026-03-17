<template>
  <div class="flex flex-col px-3 mb-3">
    <div class="flex">
      <div
        class="cursor-pointer px-3 py-2 dark:text-black-400"
        :class="{ 'text-primary border-primary border-b dark:text-white dark:border-white': view == 'notes' }"
        @click="view = 'notes'"
      >
        <Fa :icon="['fad', 'notes']" />
        Keep Notes
      </div>
      <div
        v-if="useSubscription().hasSubscriptionTier(Tier.Essential)"
        class="cursor-pointer px-3 py-2 dark:text-black-400"
        :class="{ 'text-primary border-primary border-b dark:text-white dark:border-white': view == 'insights' }"
        @click="view = 'insights'"
      >
        <Fa :icon="['fas', 'sparkles']" />
        AI Coach for 1:1
      </div>
    </div>
    <Notes class="flex-1" :one-on-one="oneOnOne" :session="session" v-show="view == 'notes'" />
    <AiInsights
      class="flex-1"
      v-if="session && session?.meta?.pre_meeting_insight_status == 'completed'"
      :oneOnOne="oneOnOne"
      :session="session"
      v-show="view == 'insights'"
    />

    <!-- no insights placeholder -->
    <div
      class="flex-1"
      v-if="session && !session?.meta?.pre_meeting_insight_status"
      v-show="view == 'insights'"
    >
      <div
        class="text-2xl bg-white min-h-[200px] h-full border rounded-b relative flex flex-col items-center justify-center dark:border-gray-600 dark:bg-black-700"
      >
        <div class="text-center mb-3 text-gray-500">
          <Fa :icon="['fas', 'sparkles']" />
        </div>
        <div class="text-center dark:text-black-400">
          Pre-Meeting Insights Unavailable
          <div v-if="useSubscription().hasEnoughAICredits(Model.OneOnOne)" class="text-sm text-gray-500">
            The Pre-Meeting Insights for this session are currently unavailable, or no insights were
            generated.
          </div>
          <div v-else class="text-sm text-gray-500">
            You don't have enough credits to view Pre-Meeting Insights. Please top up your AI credits to view Pre-Meeting Insights.
            <div v-if="usePermission().isAdmin()" class="text-center mt-3">
              <button
                @click="useSubscription().redirectToTopUp"
                class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg bg-primary text-white hover:bg-blue-800">
                Top up AI Credits
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// relative components
import Notes from './components/Notes/index.vue'
import AiInsights from './components/AiInsights/index.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription'
import Tier from '@/enum/modules/subscription/Tier'
import Model from '@/enum/modules/Model'
import usePermission from '@/composables/usePermission'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>
  }
})

// refs
const view = ref('notes')
</script>