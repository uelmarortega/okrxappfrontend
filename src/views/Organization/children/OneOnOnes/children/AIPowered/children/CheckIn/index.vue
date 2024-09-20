<template>
  <div class="p-4">
    <div class="text-lg">Team Member Check-in</div>



    <div class="w-full h-full flex text-center absolute-center justify-center items-center">
      <div v-show="!session">
        <div class="flex justify-center"><img class="mb-10"
            src="@/assets/images/1on1/ai_powered/team-member-check-in.svg" /></div>
        <div class="text-[30px] font-bold mb-3">Team Member Check-in</div>
        <div class="text-md mb-5">Share your progress, challenges, and goals to get ready for your 1-on-1.</div>
        <div>


          <!-- create session to start check-in -->
          <!-- to add: only member can create -->
          <CreateSession label="Start" :one-on-one="oneOnOne" />

        </div>
      </div>

      <div v-show="session">
        <div>
          <div v-if="session && currentStep === 1">
            <WordBarometer :one-on-one="oneOnOne" :session="session" />
          </div>
          <div v-else-if="session && currentStep === 2">
            <TopWins :one-on-one="oneOnOne" :session="session" />
          </div>
          <div v-else-if="session && currentStep === 3">
            <FeelingAwareness :one-on-one="oneOnOne" :session="session" />
          </div>
          <div v-else-if="session && currentStep === 4">
            <TopChallenges :one-on-one="oneOnOne" :session="session" />
          </div>



          <div class="flex justify-end space-x-4 mt-10" v-if="session">
            <!-- Prev button - only visible if currentStep > 1 -->
            <div v-if="currentStep > 1" class="flex">
              <button type="button" @click="goToPrevStep"
                class="px-5 py-3 text-md font-medium text-center inline-flex items-center text-primary 
          bg-white border !border-primary rounded-lg hover:bg-blue-800 hover:text-white !hover:border-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
                <Fa class="mr-2 text-md" :icon="['fal', 'arrow-left']" />
                Previous
              </button>
            </div>

            <!-- Next/Submit button - changes based on currentStep -->
            <div class="flex">
              <button type="button" @click="handleButtonClick" :class="[
        'px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
        currentStep < 4
          ? 'bg-primary text-white hover:bg-blue-800'
          : 'text-white border border-[#1560F6] bg-[linear-gradient(110deg,#1560F6,45%,#0f4acb,55%,#1560F6)] bg-[length:200%_100%] animate-shimmer'
      ]">
                <span v-if="currentStep < 4">Next</span>
                <span v-else>Submit</span>
                <Fa v-if="currentStep < 4" class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// relative components
import CreateSession from './components/CreateSession'
import WordBarometer from './components/Steps/WordBarometer.vue'
import TopWins from './components/Steps/TopWins.vue'
import FeelingAwareness from './components/Steps/FeelingAwareness.vue'
import TopChallenges from './components/Steps/TopChallenges/index.vue'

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

const currentStep = computed(() => {
  const step = parseInt(route.query.step as string, 10) || 1;
  return Math.min(step, 4); // Ensure step doesn't exceed 4
});

const handleButtonClick = () => {
  if (currentStep.value < 4) {
    goToNextStep();
  } else {
    // Navigate to the route when submitting
    router.push({ name: 'one_on_one.ai_powered.insights' });
  }
};


function goToNextStep() {
  emits('nextStep')
}

function goToPrevStep() {
  emits('prevStep')
}
</script>