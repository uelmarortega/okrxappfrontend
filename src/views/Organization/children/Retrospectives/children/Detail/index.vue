<template>
  <div v-if="isViewable && retrospective" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center my-[0.03rem] dark:bg-black-900 dark:border-b-gray-800">
      <div class="p-3 flex items-center space-x-2">
        <div class="text-lg font-semibold dark:text-white">
          {{ retrospective.name }}
        </div>
        <template v-if="retrospective.deleted_at">
          <div class="text-red-500 mr-2">
            (Archived)
          </div>
        </template>
      </div>
      <div class="mx-auto">
        <CountdownTimer v-if="!retrospective.deleted_at" :timerableId="retrospective.retrospective_id" timerableType="retrospective" />
      </div>
      <div class="flex px-3 items-center space-x-1">
        <RetrospectiveUserControls v-if="!retrospective.deleted_at" :retrospective="retrospective" class="border-r mr-3 dark:border-gray-600" />
        <SessionTimer class="mr-3" />
        <GroundRules /> 

        <!-- session recorder -->
        <div>
          <button @click="handleViewRecording" v-if="session?.recording_status == 'completed'"
            v-tippy="'View Session Recording'"
            class="mx-2 flex space-x-2 items-center px-2 py-1 font-semibold focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-primary">
            <Fa :icon="['fal', 'video']" />
            <div>Playback</div>
          </button>
        </div>

        <SessionControls isNotRecurring isDefaultEmojiHidden isChatDisabled
          :role="authRetrospectiveUser?.role || 'guest'" :sessionableId="retrospective.retrospective_id"
          sessionableType="retrospective" session-name="Retrospective" />
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex flex-col">
        <div class="p-4" v-if="session">
          <Navigation :session="session" :retrospective="retrospective" />
        </div>
        <div class="flex-1 relative" :class="session?.status === SessionStatus.InProgress ? 'mb-[35px]' : ''">
          <PerfectScrollbar class="!absolute w-full h-full flex flex-col">
            <router-view v-if="session" :retrospective="retrospective" />
            <div v-else class="absolute-center">
              <div class="text-center">
                <RetrospectiveIcon class="mx-auto" width="100px" height="100px" />
                <div class="text-lg my-4 dark:text-black-400">Retrospective</div>
                <div class="max-w-[500px] text-gray-500 dark:text-black-400">
                  Commonly referred to as a "Sprint Retrospective" in an Agile context, is an
                  important meeting that's held at the end of each project, phase, or sprint. The
                  aim is to reflect on what happened, identify what worked well, determine the areas
                  for improvement, and define concrete actions to implement in the next sprint or
                  project.
                </div>
              </div>
            </div>
          </PerfectScrollbar>
        </div>
      </div>
      <div class="bg-white border-l relative w-[60px] dark:bg-black-900 dark:border-l-gray-600">
        <Participants :retrospective="retrospective" />
      </div>
    </div>
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>

  <!-- session recorder modal -->
  <!-- @vue-ignore -->
  <SessionRecorderModal ref="sessionRecorderModal" :actionableData="retrospective" :actionableType="Model.Retrospective"
    :actionable-id="retrospective?.retrospective_id" :session="session" />

</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { authStore } from '@/stores/auth'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { sessionStore } from '@/stores/session/session'

// enums
import Model from '@/enum/modules/Model'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import CountdownTimer from '@/components/atomic-design/organisms/Timer/CountdownTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import RetrospectiveIcon from '@/components/atomic-design/atoms/icons/retrospective/retrospective.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

// relative components
import Participants from './components/Participants/index.vue'
import Navigation from './components/Navigation/index.vue'
import RetrospectiveUserControls from './components/RetrospectiveUserControls/index.vue'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import GroundRules from './components/GroundRules/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

// computed
const retrospective = computed(() =>
  retrospectiveStore().entries.find((i: any) => i.retrospective_id == route.params.retrospective_id)
)
const authRetrospectiveUser = computed(() =>
  retrospectiveUserStore().entries.find(
    (i) =>
      i.retrospective_id == retrospective.value?.retrospective_id &&
      i.user_id == authStore().user?.user_id
  )
)
const session = computed(() => sessionStore().currentSession)
const isViewable = computed(() => {
  if (isLoaded.value && retrospective.value) {
    return useRetrospective().checkIfAuthCanView(retrospective.value)
  }
  return
})

const handleViewRecording = () => {
  sessionRecorderModal.value?.show();
};

// methods
function fetch() {
  retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
      ...(route.query.trashed && { trashed: route.query.trashed }),
      eager_loads: [
        'retrospectiveUsers.user.profile',
        'videoRoom',
        'latestSession.attendances',
        'countdownTimer',
        'questionForm.formFields.formResponses',
        'retrospectiveFormat.retrospectiveTabs.retrospectiveEntries.user.profile',
        'retrospectiveFormat.retrospectiveTabs.retrospectiveEntries.emojiReactions',
        'retrospectiveActionItems.user.profile',
        'retrospectiveActionItems.retrospectiveActionItemable',
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  await retrospectiveStore().listen(parseInt(route.params.retrospective_id.toString()))
  fetch()
})
</script>