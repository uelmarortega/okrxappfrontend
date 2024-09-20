<template>
  <div v-if="isViewable && oneOnOne" class="h-full flex flex-grow flex-col">
    <div class="border-b bg-white flex items-center">
      <div class="mr-auto text-lg p-3 font-semibold">
        {{ oneOnOne.name }}
      </div>

      <div class="p-3 flex space-x-2 items-center">
        <div class="text-gray-500">
          Meeting starts in:
        </div>
        <div class="font-semibold text-base text-gray-700">--</div>
      </div>

      <div class="ml-auto p-3 pr-5 text-primary font-semibold">
        {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'cccc, LLL do, yyyy') }}
      </div>
    </div>

    <div class="grow p-3">
      <div class="bg-white shadow-lg rounded-md h-full flex flex-col">


        <!-- Dynamic Progress Bar -->
        <div v-if="currentSession && !isInsightsRoute">
          <div class="w-full bg-blue-200 !rounded-tr-md !rounded-tl-md h-2.5">
            <div
              class="bg-blue-600 h-2.5 !rounded-tl-md rounded-tr-md rounded-br-md transition-all duration-500 ease-in-out"
              :style="{ width: progressWidth }">
            </div>
          </div>

          <!-- Step Display -->
          <div class="flex justify-end pr-3 pt-2 !absolute right-3">
            <div class="text-md text-gray-500">
              <span class="text-gray-800 font-semibold">{{ currentStep }}</span> of
              <span class="text-gray-800 font-semibold">{{ totalSteps }}</span>
            </div>
          </div>
        </div>

        <div class="flex grow">
          <div class="grow relative">
            <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
              <!-- router view redirects to check-in page -->
              <router-view :oneOnOne="oneOnOne" :session="currentSession" class="grow" @nextStep="goToNextStep"
                @prevStep="goToPrevStep" />
            </PerfectScrollbar>
          </div>
        </div>
      </div>
    </div>


  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { format } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { sessionStore } from '@/stores/session/session'

// enums
import Model from '@/enum/modules/Model'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

// relative components
// import Navigation from './components/Navigation/index.vue'

const route = useRoute()
const router = useRouter();
const isLoaded = ref(false)
const isFetchingSession = ref(true)
let abortController: AbortController

const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value)
  }
  return
})

const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === oneOnOne.value?.one_on_one_id && i.sessionable_type === Model.OneOnOne && i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)

const isInsightsRoute = computed(() => route.name === 'one_on_one.ai_powered.insights');

// Constants for step control
const totalSteps = 4;
const currentStep = computed(() => {
  const step = parseInt(route.query.step as string, 10) || 1;
  return Math.min(step, totalSteps);
});
const progressWidth = computed(() => {
  return `${(currentStep.value / totalSteps) * 100}%`;
});


// methods
const goToNextStep = () => {
  const nextStep = currentStep.value + 1;
  if (nextStep <= totalSteps) {
    router.push({ query: { step: nextStep.toString() } });
  }
};

const goToPrevStep = () => {
  const nextStep = currentStep.value - 1;
  if (nextStep <= totalSteps) {
    router.push({ query: { step: nextStep.toString() } });
  }
};


async function fetch() {
  await oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: ['oneOnOneUsers.user.profile', 'videoRoom', 'latestSession']
    })
    .then(() => {
      isLoaded.value = true
    })
}


function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        sessionable_id: oneOnOne.value?.one_on_one_id,
        sessionable_type: Model.OneOnOne,
        session_date: format(oneOnOneStore().currentDate, 'yyyy-MM-dd'),
        eager_loads: ["coachingLog", "attendances"]
      },
      abort_controller: abortController,
      use_fetch_history: true
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}


onMounted(async () => {
  oneOnOneStore().listen(route.params.one_on_one_id.toString())
  await fetch()
})

watch(
  () => oneOnOneStore().currentDate,
  () => {
    fetchSession()
  }
)


</script>