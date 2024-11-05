<template>
  <div v-if="isViewable && retrospective" class="h-full">
    <CreateRecurringRetrospective v-if="possiblyCreateNewRetrospective" :retrospective="retrospective" />
    <div v-else class="h-full flex flex-col">
      <div class="bg-white border-b flex items-center">
        <div class="p-3">
          <div class="text-lg font-semibold">
            {{ retrospective.name }}
          </div>
        </div>
        <div class="mx-auto">
          <CountdownTimer
            :timerableId="retrospective.retrospective_id"
            timerableType="retrospective"
          />
        </div>
        <div class="flex px-3 items-center">
          <RetrospectiveUserControls :retrospective="retrospective" class="border-r mr-3" />
          <SessionTimer class="mr-3" />

          <!-- session recorder -->
          <div>
            <button
              @click="handleViewRecording"
              v-if="session?.recording_status == 'completed'"
              v-tippy="'View Session Recording'"
              class="mx-2 flex space-x-2 items-center px-2 py-1 font-semibold focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-primary"
            >
              <Fa :icon="['fal', 'video']" />
              <div>Playback</div>
            </button>
          </div>

          <SessionControls
            isNotRecurring
            isDefaultEmojiHidden
            isChatDisabled
            :role="authRetrospectiveUser?.role || 'guest'"
            :sessionableId="retrospective.retrospective_id"
            sessionableType="retrospective"
            session-name="Retrospective"
          />
        </div>
      </div>
      <div class="grow flex">
        <div class="grow flex flex-col">
          <div class="p-4" v-if="session">
            <Navigation :session="session" :retrospective="retrospective" />
          </div>
          <div
            class="flex-1 relative"
            :class="session?.status === SessionStatus.InProgress ? 'mb-[35px]' : ''"
          >
            <PerfectScrollbar class="!absolute w-full h-full flex flex-col">
              <router-view v-if="session" :retrospective="retrospective" />
              <div v-else class="absolute-center">
                <div class="text-center">
                  <RetrospectiveIcon class="mx-auto" width="100px" height="100px" />
                  <div class="text-lg my-4">Retrospective</div>
                  <div class="max-w-[500px] text-gray-500">
                    Commonly referred to as a "Sprint Retrospective" in an Agile context, is an
                    important meeting that's held at the end of each project, phase, or sprint. The
                    aim is to reflect on what happened, identify what worked well, determine the
                    areas for improvement, and define concrete actions to implement in the next
                    sprint or project.
                  </div>
                </div>
              </div>
            </PerfectScrollbar>
          </div>
        </div>
        <div class="bg-white border-l relative w-[60px]">
          <Participants :retrospective="retrospective" />
        </div>
      </div>
    </div>
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>

  <!-- session recorder modal -->
  <!-- @vue-ignore -->
  <SessionRecorderModal
    ref="sessionRecorderModal"
    :actionableData="retrospective"
    :actionableType="Model.Retrospective"
    :actionable-id="retrospective?.retrospective_id"
    :session="session"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { isToday, parseISO } from 'date-fns'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { authStore } from '@/stores/auth'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'
import { sessionStore } from '@/stores/session/session'
import { scheduleStore } from '@/stores/schedule/schedule'

// enums
import Model from '@/enum/modules/Model'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import CountdownTimer from '@/components/atomic-design/organisms/Timer/CountdownTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import RetrospectiveIcon from '@/components/atomic-design/atoms/icons/retrospective/retrospective.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue'

// relative components
import Participants from './components/Participants/index.vue'
import Navigation from './components/Navigation/index.vue'
import RetrospectiveUserControls from './components/RetrospectiveUserControls/index.vue'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import CreateRecurringRetrospective from './components/CreateRecurringRetrospective/index.vue'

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
const schedule = computed(() => scheduleStore().entries.find(i => i.scheduleable_id == retrospective.value?.retrospective_id && i.scheduleable_type == Model.Retrospective))
const sessionIsToday = computed(
  () => session.value && isToday(parseISO(session.value.session_date))
)
const possiblyCreateNewRetrospective = computed(() => !sessionIsToday.value && schedule.value?.is_recurring)
const isViewable = computed(() => {
  if (isLoaded.value && retrospective.value) {
    return useRetrospective().checkIfAuthCanView(retrospective.value)
  }
  return
})

const handleViewRecording = () => {
  sessionRecorderModal.value?.show()
}

// methods
function fetch() {
  retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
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
        'schedule'
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  retrospectiveStore().listen(parseInt(route.params.retrospective_id.toString()))
  fetch()
})
</script>
