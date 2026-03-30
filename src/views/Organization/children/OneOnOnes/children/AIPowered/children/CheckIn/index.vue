<template>
  <div>
    <div class="p-4" v-if="authOneOnOneUser?.role === OneOnOneUserRole.Member">
      <div class="text-lg dark:text-white" v-if="session">Team Member Check-in</div>
      <div class="text-center absolute-center">
        <div v-show="!session">
          <div class="flex justify-center">
            <LottieAnimation class="mb-10" path="/json/ai_powered/team-member-check-in.json" :loop="true"
              :autoplay="true" />
          </div>
          <div class="text-[30px] font-bold mb-3 dark:text-white">Team Member Check-in</div>
          <div class="text-md mb-5 dark:text-black-400">Share your progress, challenges, and goals to get ready for your 1-on-1.</div>
          <div>
            <CreateSession label="Start" :one-on-one="oneOnOne" />
          </div>
        </div>

        <div v-show="session">
          <div>
            <div v-if="session && currentStep === 1">
              <WordBarometer ref="step" :one-on-one="oneOnOne" :session="session" />
            </div>
            <div v-else-if="session && currentStep === 2">
              <TopWins ref="step" :one-on-one="oneOnOne" :session="session" />
            </div>
            <div v-else-if="session && currentStep === 3">
              <NewWaysYouUsedAI ref="step" :one-on-one="oneOnOne" :session="session" />
            </div>
            <div v-else-if="session && currentStep === 4">
              <FeelingAwareness ref="step" :one-on-one="oneOnOne" :session="session" />
            </div>
            <div v-else-if="session && currentStep === 5">
              <TopChallenges ref="step" :one-on-one="oneOnOne" :session="session" />
            </div>


            <div class="flex justify-end space-x-4 mt-10" v-if="session">
              <div v-if="currentStep > 1" class="flex">
                <button type="button" @click="goToPrevStep"
                  class="px-5 py-3 text-md font-medium text-center inline-flex items-center text-primary 
            bg-white dark:bg-black-400 border !border-primary rounded-lg hover:bg-blue-800 hover:text-white !hover:border-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:hover:bg-blue-800 dark:hover:text-white dark:!hover:border-blue-800">
                  <Fa class="mr-2 text-md" :icon="['fal', 'arrow-left']" />
                  Previous
                </button>
              </div>

              <div class="flex">
                <button type="button" @click="handleButtonClick" :disabled="isSubmitting" :class="[
                  'px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
                  currentStep < 5
                    ? 'bg-primary text-white hover:bg-blue-800'
                    : 'text-white border border-[#4D11F6] bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer'
                ]">
                  <span v-if="currentStep < 5">Next</span>
                  <span v-else>Submit</span>
                  <Spinner color="purple" v-if="isSubmitting" class="ml-2" />
                  <Fa v-else-if="currentStep < 5" class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- if the leader directly access the check-in steps link -->
    <div class="absolute-center" v-else>
      <div class="text-center mb-3 text-warning">
        <FontAwesomeIcon :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
      </div>
      <div class="text-center mb-10">
        <div class="text-3xl mb-2 dark:text-black-400">Access Restricted</div>
        <div class="text-base text-gray-500 dark:text-black-400">
          The team member should be the one in charge of completing the check-in.
        </div>
      </div>
      <div class="text-center">
        <router-link :to="{ name: 'one_on_one.ai_powered.insights' }"
          class="border border-primary text-primary p-3 rounded-lg hover:bg-primary hover:text-white dark:bg-primary dark:text-white">
          Go back to the waiting page
          <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
        </router-link>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Spinner } from 'flowbite-vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionStore } from '@/stores/session/session'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'
import { subscriptionStore } from '@/stores/organization/subscription'

// atomic components
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'

// relative components
import CreateSession from './components/CreateSession.vue'
import WordBarometer from './components/Steps/WordBarometer.vue'
import TopWins from './components/Steps/TopWins.vue'
import FeelingAwareness from './components/Steps/FeelingAwareness/index.vue'
import TopChallenges from './components/Steps/TopChallenges/index.vue'
import NewWaysYouUsedAI from './components/Steps/NewWaysYouUsedAI/index.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription'
import Model from '@/enum/modules/Model'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  }
})

const emits = defineEmits(['nextStep', 'prevStep'])

const route = useRoute()
const router = useRouter()

// refs
const step = ref()
const isSubmitting = ref(false)

// computed
const currentStep = computed(() => {
  const step = parseInt(route.query.step as string, 10) || 1;
  return Math.min(step, 5); // Ensure step doesn't exceed 5
});
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.user_id === authStore().user_id))

// functions
async function handleButtonClick() {
  isSubmitting.value = true
  if (await step.value.save()) {
    goToNextStep();
    isSubmitting.value = false
  } else {
    isSubmitting.value = false
    return
  }

  if (currentStep.value == 5) {
    isSubmitting.value = true

    await subscriptionStore().fetch(authStore().currentOrganization)
    
    if (useSubscription().hasEnoughAICredits(Model.OneOnOne)) {
      aiInsightStore().generateAiInsights(props.session?.session_id as number, 'session', true)
        .then(() => {
          // refresh session data
          sessionStore().find(props.session?.session_id as number)
            .then(() => {
              router.push({ name: 'one_on_one.ai_powered.insights' });
            })
        })
        .catch(() => {
          router.push({ name: 'one_on_one.ai_powered.insights' });
        })
    } else {
       router.push({ name: 'one_on_one', params: { one_on_one_id: props.oneOnOne.one_on_one_id }})
    }
  }
};

function goToNextStep() {
  emits('nextStep');
}

function goToPrevStep() {
  emits('prevStep');
}
</script>

<style lang="scss" scoped>
.spinner-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  background-color: rgb(255 255 255 / 92%);
}

.dark .spinner-overlay {
  background-color: #374151 !important;
  opacity: 0.9 !important;
}
</style>