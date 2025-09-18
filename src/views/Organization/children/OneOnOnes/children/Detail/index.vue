<template>
  <div v-if="isViewable && oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center my-[0.03rem] dark:bg-black-900 dark:border-b-gray-800">
      <div class="flex-1 flex items-center dark:text-white">
        <!-- regular routing -->
        <router-link v-if="route.name !== 'one_on_one.export_preview'" :to="{ name: 'one_on_one.overview' }"
          v-tippy="'Back to 1:1 Overview'"
          class="whitespace-nowrap rounded text-gray-500 ml-3 font-medium hover:text-gray-900 dark:text-white">
          <div class="flex items-center space-x-1">
            <Fa :icon="['fal', 'chevron-left']" />
          </div>
        </router-link>

        <div v-if="route.name === 'one_on_one.export_preview'">
          <a :href="`/organization/${authStore()?.current_organization_uuid}/one-on-ones/${oneOnOne.one_on_one_id
            }/main`">
            <a v-tippy="{ content: '1on1 Room', placement: 'left' }"
              class="px-2 py-1 active:ring-2 focus:ring-2 rounded ml-3 dark:text-white">
              <Fa :icon="['fal', 'arrow-left']" />
            </a>
          </a>
        </div>
        <div class="text-lg p-3">
          {{ oneOnOne.name }}

          <span v-if="oneOnOne.deleted_at" class="text-red-500"> (Archived)</span>
        </div>

        <div class="ml-auto pr-[40px] flex" :class="{ hidden: route.name == 'one_on_one.export_preview' }">
          <SessionTimer />
          <MacroTimer :session="currentSession" />
        </div>
      </div>
      <!-- show in export preview route -->
      <div class="flex-1 flex items-center" v-if="route.name === 'one_on_one.export_preview'">
        <div class="flex mx-auto items-center">
          <div class="mr-2 text-base dark:text-black-400">Session Date:</div>
          <Popover :reference-props="{ class: 'grow flex-col flex' }" :date="currentDate" :one-on-one="oneOnOne"
            :isLoaded="isLoaded" v-tippy="'View session dates'">
            <!-- @vue-ignore -->
            <button class="text-lg flex items-center text-primary dark:text-white" @click="expandExport()">
              {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'cccc, LLL do, yyyy') }}
            </button>
          </Popover>
        </div>
      </div>
      <div class="flex items-center px-3" :class="{ 'flex-1': route.name != 'one_on_one.export_preview' }">
        <div class="mx-auto" :class="{ hidden: route.name == 'one_on_one.export_preview' }">
          <DateNavigation :oneOnOne="oneOnOne" />
        </div>
        <!-- purposely hidden to keep the layout in export view -->
        <div :class="{ hidden: route.name == 'one_on_one.export_preview' || oneOnOne?.deleted_at }">
          <SessionControls :currentSession="currentSession" :oneOnOne="oneOnOne"
            v-if="route.name !== 'one_on_one.export_preview'" />
        </div>

        <!-- session recorder -->
        <div v-if="currentSession?.status == SessionStatus.Completed"
          :class="{ 'border-l pl-2': authOneOnOneUser?.role == OneOnOneUserRole.Leader }" class="ml-2">
          <Button v-if="postMeetingStatus == SessionStatus.Completed" outlined @click="viewInsights" class="dark:bg-primary dark:text-white">
            <Fa class="mr-2 animate-pulse" :icon="['fas', 'sparkles']" />
            View Insights
          </Button>
          <div v-else-if="postMeetingStatus == SessionStatus.InProgress" class="flex mr-2 animate-pulse font-semibold"
            v-tippy="'AI Insights of this will be available soon!'">
            <LottieAnimation path="/json/ai_powered/ai-icon.json" :customClass="'!w-[1rem] mr-3'" :loop="true"
              :autoplay="true" />
            Generating Insights
          </div>
        </div>
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex">
        <div class="flex-1 relative" v-if="route.name != 'one_on_one.export_preview'">
          <PerfectScrollbar class="!absolute w-full h-full">
            <div class="flex flex-col h-full min-h-[400px]">
              <ParticipantsVideoFeed :one-on-one="oneOnOne" />
              <NoteAndInsights class="flex-1" :one-on-one="oneOnOne" :session="currentSession" />
              <Observers :oneOnOne="oneOnOne" />
            </div>
          </PerfectScrollbar>
        </div>
        <div v-if="!isVideoFeedExpanded" class="flex-1 relative border-l bg-gray-50 dark:bg-black-700 dark:border-l-gray-600">
          <div v-if="isFetchingSession" class="p-6 absolute-center w-[80%]">
            <LoaderPlaceholder />
          </div>
          <PerfectScrollbar v-else class="!absolute w-full h-full">
            <router-view :oneOnOne="oneOnOne" :currentDate="currentDate" :session="currentSession"
              :filterExportForm="filterExportForm" :authOneOnOneUser="authOneOnOneUser" />
          </PerfectScrollbar>
        </div>

        <!-- copilot toggable -->
        <transition enter-active-class="transition-opacity ease-in-out duration-500"
          leave-active-class="transition-opacity ease-in-out" enter-from-class="opacity-0" enter-to-class="opacity-100"
          leave-from-class="opacity-100" leave-to-class="opacity-0">
          <!-- <CoPilot v-if="copilotSessionStore().isWidgetExpanded" @close="handleCloseCopilot" :oneOnOne="oneOnOne" /> -->
          <Copilot class="w-[350px] border-l dark:border-l-gray-600" v-if="currentSession && copilotSessionStore().isWidgetExpanded"
            :sessionableId="currentSession.session_id" />
        </transition>

        <!-- export macro pdf -->
        <ExportMacro class="border-l" v-if="route.name == 'one_on_one.export_preview'"
          @filter-form-export="filterExport" />
      </div>
      <div class="bg-white border-l relative w-[60px] dark:bg-black-900 dark:border-l-gray-600" v-if="route.name != 'one_on_one.export_preview'">
        <Macros :session="currentSession" :authRole="authOneOnOneUser?.role" />
        <CopilotChatButton @click="showCopilotChat = !showCopilotChat" class="absolute bottom-3 right-1" />
      </div>
    </div>

    <!-- session recorder modal -->
    <SessionRecorderModal ref="sessionRecorderModal" v-if="currentSession" :actionableData="oneOnOne"
      :actionableType="Model.OneOnOne" :actionable-id="oneOnOne?.one_on_one_id" :session="currentSession" />

    <!-- CopilotChat Component - Draggable anywhere in the One-on-One view -->
    <template v-if="currentSession && authOneOnOneUser">
      <transition
        enter-active-class="transition-opacity ease-in-out duration-300"
        leave-active-class="transition-opacity ease-in-out duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <CopilotChat
          v-show="showCopilotChat && oneOnOne"
          @close="showCopilotChat = false"
          @start-timer="startTimer"
          :oneOnOne="oneOnOne"
          :session="currentSession"
          :authOneOnOneUser="authOneOnOneUser"
        />
      </transition>
    </template>

    <!-- Timer Component - Draggable timer overlay -->
    <Timer 
      v-show="showTimer" 
      :timerData="currentTimerData" 
      @maximize="handleMaximizeTimer" 
      @close="handleCloseTimer" 
      @stop="handleStopTimer"
      @start="handleStartTimer" 
    />
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { format } from 'date-fns'
import Cookies from 'js-cookie'

// composables
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// enums
import Model from '@/enum/modules/Model'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { sessionStore } from '@/stores/session/session'
import { userSignatureStore } from '@/stores/user_signature/user_signature'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'
import { copilotSessionStore } from '@/stores/ai/copilot_session'

// common components
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'
import Copilot from '@/components/atomic-design/organisms/Copilot/index.vue'

// relative components
import Macros from './components/Macros/index.vue'
import ParticipantsVideoFeed from './components/ParticipantsVideoFeed/index.vue'
import Observers from './components/Observers/index.vue'
import DateNavigation from './components/DateNavigation/index.vue'
import SessionControls from './components/SessionControls.vue'
import Popover from './components/Export/index.vue'
import ExportMacro from './components/Export/Macros/index.vue'
import NoteAndInsights from './components/NotesAndInsights/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import MacroTimer from './components/MacroTimer.vue'
import CopilotChat from './children/CopilotChat/index.vue'
import CopilotChatButton from './children/CopilotChat/components/Button.vue'
import Timer from './children/CopilotChat/components/Tabs/MeetingFlow/components/Timer.vue'

// states
const isLoaded = ref(false)
const route = useRoute()
const router = useRouter()
const currentDate = format(new Date(), 'y-LL-dd')
const isFetchingSession = ref(true)
const filterExportForm = ref({})
let abortController: AbortController
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()
const showCopilotChat = ref(false)

// Timer state
const showTimer = ref(false)
const currentTimerData = ref({
  title: 'One-on-One Session',
  targetMinutes: 30,
  elapsedTime: 0,
  isRunning: false
})

// computed
const postMeetingStatus = computed(() => {
  var post_meeting_status: any

  try {
    post_meeting_status = JSON.parse(currentSession.value?.pmi_status || '{}')
  } catch (err) {
    //
  }

  return post_meeting_status?.standard_report || currentSession.value?.pmi_status
})
const isVideoFeedExpanded = computed(() => route.name == 'one_on_one.main')
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter((i) => i.one_on_one_id === oneOnOne.value?.one_on_one_id)
)
const authOneOnOneUser = computed(
  () =>
    oneOnOneUsers.value?.find(
      (i) => i.one_on_one_id == oneOnOne.value?.one_on_one_id && i.user_id === authStore().user_id
    )
)
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value) || useOneOnOne().checkIfAuthIsCoachOfTeamMember(oneOnOne.value.one_on_one_id)
  }
  return
})
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) =>
      i.sessionable_id === oneOnOne.value?.one_on_one_id &&
      i.sessionable_type === Model.OneOnOne &&
      i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)

// methods
async function fetch() {
  isLoaded.value = false
  await oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      ...(route.query.trashed && { trashed: route.query.trashed }),
      eager_loads: [
        'oneOnOneUsers.user.profile',
        'oneOnOneUsers.user.employmentProfile.resultsCoach',
        'videoRoom',
        'latestSession',
        'macros'
      ]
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
        eager_loads: ['coachingLog', 'attendances', 'timers']
      },
      abort_controller: abortController,
      use_fetch_history: true
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

// re-initialized signature here - ensuring it is loaded inside
function fetchUserSignature() {
  userSignatureStore().get({
    params: {
      user_ids: [...oneOnOneUsers.value.map((i) => i.user_id)]
    }
  })
}

function expandExport() {
  // @ts-ignore
  oneOnOneStore().toggleExport()
}

function filterExport(form: any) {
  filterExportForm.value = form
}

function viewInsights() {
  router.push({ name: 'one_on_one.ai_powered.wrap_up' })
  setTimeout(() => {
    Cookies.set('wrap_up_from', 'room', { expires: 365 })
  }, 100)
}

// Timer methods
function startTimer(item: any) {
  currentTimerData.value = {
    title: item.title,
    targetMinutes: item.targetMinutes,
    elapsedTime: item.elapsedTime,
    isRunning: true
  }
  showTimer.value = true
  showCopilotChat.value = false
}

function handleMaximizeTimer() {
  showTimer.value = false
  showCopilotChat.value = true
}

function handleCloseTimer() {
  showTimer.value = false
}

function handleStopTimer() {
  currentTimerData.value.isRunning = false
}

function handleStartTimer() {
  currentTimerData.value.isRunning = true
}

watch(
  () => oneOnOneStore().currentDate,
  () => fetchSession()
)

watch(
  () => route.params.one_on_one_id,
  async () => {
    // @ts-ignore
    oneOnOneStore().isExportPdfExpanded = false
    oneOnOneStore().listen(route.params.one_on_one_id.toString())
    await fetch()
    fetchUserSignature()
  }, { immediate: true }
)
</script>
