<template>
  <div class="spinner-overlay" v-if="isGenerating">
    <div class="flex flex-col items-center gap-3">
      <div>
        <Fa :icon="['fas', 'sparkles']" class="text-6xl text-primary animate-pulse" />
      </div>
      <div>
        <h2 class="text-lg font-medium animate-pulse">Generating AI Insights...</h2>
      </div>
    </div>
  </div>

  <div class="p-4">
    <div class="text-lg" v-if="session">Team Member Check-in</div>
    <div class="text-center absolute-center">
      <div v-show="!session">
        <div class="flex justify-center"><img class="mb-10"
            src="@/assets/images/1on1/ai_powered/team-member-check-in.svg" /></div>
        <div class="text-[30px] font-bold mb-3">Team Member Check-in</div>
        <div class="text-md mb-5">Share your progress, challenges, and goals to get ready for your 1-on-1.</div>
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
            <FeelingAwareness ref="step" :one-on-one="oneOnOne" :session="session" />
          </div>
          <div v-else-if="session && currentStep === 4">
            <TopChallenges ref="step" :one-on-one="oneOnOne" :session="session" />
          </div>


          <div class="flex justify-end space-x-4 mt-10" v-if="session">
            <div v-if="currentStep > 1" class="flex">
              <button type="button" @click="goToPrevStep"
                class="px-5 py-3 text-md font-medium text-center inline-flex items-center text-primary 
          bg-white border !border-primary rounded-lg hover:bg-blue-800 hover:text-white !hover:border-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
                <Fa class="mr-2 text-md" :icon="['fal', 'arrow-left']" />
                Previous
              </button>
            </div>

            <div class="flex">
              <button type="button" @click="handleButtonClick" :disabled="isSubmitting" :class="[
                'px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
                currentStep < 4
                  ? 'bg-primary text-white hover:bg-blue-800'
                  : 'text-white border border-[#1560F6] bg-[linear-gradient(110deg,#1560F6,45%,#0f4acb,55%,#1560F6)] bg-[length:200%_100%] animate-shimmer'
              ]">
                <span v-if="currentStep < 4">Next</span>
                <span v-else>Submit</span>
                <Spinner v-if="isSubmitting" class="ml-2" />
                <Fa v-else-if="currentStep < 4" class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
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
import { ref, computed, type PropType } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Spinner } from 'flowbite-vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// relative components
import CreateSession from './components/CreateSession.vue'
import WordBarometer from './components/Steps/WordBarometer.vue'
import TopWins from './components/Steps/TopWins.vue'
import FeelingAwareness from './components/Steps/FeelingAwareness/index.vue'
import TopChallenges from './components/Steps/TopChallenges/index.vue'

defineProps({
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

const currentStep = computed(() => {
  const step = parseInt(route.query.step as string, 10) || 1;
  return Math.min(step, 4); // Ensure step doesn't exceed 4
});

const isGenerating = ref(false);

async function handleButtonClick() {
  if (currentStep.value < 4) {
    isSubmitting.value = true
    if (await step.value.save()) {
      goToNextStep();
    }
    isSubmitting.value = false
  } else {
    isGenerating.value = true

    setTimeout(() => {
      router.push({ name: 'one_on_one.ai_powered.insights' });
    }, 500);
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
</style>