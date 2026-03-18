<template>
  <div
    class="p-4 pb-[100px]"
    :class="{ '!pr-[1.8rem]': route.name == 'one_on_one.ai_powered.insights' }"
  >
    <div class="container" v-if="session">
      <div class="mb-5 flex">
        <div class="flex flex-col dark:text-white">
          <div
            :class="
              route.name == 'one_on_one.ai_powered.insights' ? 'text-md' : 'text-lg font-semibold'
            "
          >
            Team Member Check-in
          </div>
        </div>
        <div v-if="useSubscription().hasSubscriptionTier(Tier.Advanced)" class="ml-auto">
          <AICoachBtn :session="session" :authOneOnOneUser="authOneOnOneUser" />
        </div>
      </div>

      <div class="mb-5">
        <div class="mb-2 dark:text-black-400">Two-word Barometer</div>
        <div class="flex gap-5">
          <div class="flex-1">
            <ReleaseWord :session="session" :one-on-one="oneOnOne" />
          </div>
          <div class="flex-1">
            <PowerWord :session="session" :one-on-one="oneOnOne" />
          </div>
        </div>
        <WordBarometerCoaching v-if="isAICoachingShown" :session="session" />
      </div>
      <Top3Wins class="mb-5" :session="session" :isAICoachingShown="isAICoachingShown" :one-on-one="oneOnOne" />
      <NewWaysYouUsedAI class="mb-5" :session="session" :isAICoachingShown="isAICoachingShown" :one-on-one="oneOnOne" />
      <div v-if="showOldCheckIn">
        <MemberFeeling class="mb-5" :session="session" :one-on-one="oneOnOne" />
        <MemberMood class="mb-5" :session="session" :one-on-one="oneOnOne" />
        <MemberCanDo class="mb-5" :session="session" :one-on-one="oneOnOne" />
        <LeaderHelp class="mb-5" :session="session" :one-on-one="oneOnOne" />
      </div>
      <div v-else>
        <FeelingAndDoWithAwareness class="mb-5" :isAICoachingShown="isAICoachingShown" :session="session" :one-on-one="oneOnOne" />
        <TopChallenges class="mb-5" :isAICoachingShown="isAICoachingShown" :session="session" :one-on-one="oneOnOne" />
      </div>
    </div>
    <div v-else class="text-center" :class="{ 'absolute-center': !isExport }">
      <div class="text-primary mb-3 dark:text-black-400">
        <Fa :icon="['fal', 'user-check']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg dark:text-white">Check-in</div>
        <div class="text-sm mb-3 dark:text-black-400">
          <!-- explain what is checking in on team member. with a sentence -->
          Check-ins allow for ongoing communication between a manager and a team member, ensuring
          that they feel valued, heard, and supported.
        </div>
        <CreateSession label="Write a Check-in" :one-on-one="oneOnOne" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { parseISO } from 'date-fns'
import { useRoute } from 'vue-router'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// relative components
import CreateSession from '../../components/CreateSession.vue'
import ReleaseWord from './components/ReleaseWord.vue'
import PowerWord from './components/PowerWord.vue'
import MemberFeeling from './components/MemberFeeling.vue'
import MemberMood from './components/MemberMood.vue'
import MemberCanDo from './components/MemberCanDo.vue'
import LeaderHelp from './components/LeaderHelp.vue'
import Top3Wins from './components/Top3Wins.vue'
import FeelingAndDoWithAwareness from './components/FeelingAndDoWithAwareness/index.vue'
import TopChallenges from './components/TopChallenges/index.vue'
import WordBarometerCoaching from './components/Coaching/WordBarometerCoaching.vue'
import AICoachBtn from './components/AICoachBtn.vue'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import NewWaysYouUsedAI from './components/NewWaysYouUsedAI/index.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription'
import Tier from '@/enum/modules/subscription/Tier'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>
  },
  authOneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  },
  isExport: {
    type: Boolean
  }
})

const route = useRoute()

// computed
const isAICoachingShown = computed(() => oneOnOneStore().isAICoachingShown)
const showOldCheckIn = computed(() => {
  if (props.session?.session_date) {
    return parseISO(props.session.session_date).getTime() < parseISO('2024-04-26').getTime()
  }
  return
})
</script>
