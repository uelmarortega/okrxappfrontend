<template>
  <!-- <pre>test:: {{ session }}</pre> -->
  <div v-if="isViewable && reportOut" class="h-full flex flex-col">
    <div class="bg-white border-b flex items-center">
      <div class="p-3">
        <div class="text-lg font-semibold">
          {{ reportOut.name }}
        </div>
      </div>
      <div class="mx-auto">
        <CountdownTimer :timerableId="reportOut.report_out_id" timerableType="report_out" />
      </div>
      <div class="flex p-3 items-center">
        <SessionTimer class="mr-3" />

        <!-- session recorder -->
        <div>
          <button @click="handleViewRecording" v-if="session?.status == 'completed'"
            v-tippy="isSessionComplete ? 'View Session Recording' : 'Playback Unavailable'"
            class="mx-2 flex space-x-2 items-center px-2 py-1 font-semibold focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white"
            :class="statusClass">
            <Fa :icon="['fal', 'video']" />
            <div>Playback</div>
          </button>
        </div>

        <SessionControls v-if="role" :role="role" :sessionableId="reportOut.report_out_id" sessionableType="report_out"
          isNotRecurring isChatDisabled session-name="Report Out" />
      </div>
    </div>
    <div class="grow flex">
      <div class="relative w-[350px] border-r bg-white">
        <Reporters :reportOut="reportOut" />
      </div>
      <div class="flex-1 flex flex-col">
        <Navigation :reportOut="reportOut" />
        <div class="grow relative">
          <RouterView :reportOut="reportOut" />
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

  <SessionRecorderModal ref="sessionRecorderModal" :actionableData="reportOut" :actionableType="Model.ReportOut"
    :actionable-id="reportOut?.report_out_id" :session="session" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { authStore } from '@/stores/auth'
import { reportOutStore } from '@/stores/report_out/report_out'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'
import { reportOutCollaboratorStore } from '@/stores/report_out/report_out_collaborator'
import { sessionStore } from '@/stores/session/session'

// enums
import Model from '@/enum/modules/Model'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import CountdownTimer from '@/components/atomic-design/organisms/Timer/CountdownTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

// relative components
import Reporters from './components/Reporters/index.vue'
import Navigation from './components/Navigation/index.vue'
import useReportOut from '@/composables/utils/ReportOut/useReportOut'

// states
const isLoaded = ref(false)
const route = useRoute()
const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

// computed
const session = computed(() => sessionStore().currentSession)

const reportOut = computed(() =>
  reportOutStore().entries.find((i: any) => i.report_out_id == route.params.report_out_id)
)
const authReportOutReporter = computed(() =>
  reportOutReporterStore().entries.find(
    (i) =>
      i.report_out_id == reportOut.value?.report_out_id &&
      i.reporter_id == authStore().user?.user_id &&
      i.reporter_type == 'user'
  )
)
const authReportOutCollaborator = computed(() =>
  reportOutCollaboratorStore().entries.find(
    (i) =>
      i.report_out_id == reportOut.value?.report_out_id && i.user_id == authStore().user?.user_id
  )
)
const role = computed(() => {
  if (authReportOutReporter.value) {
    return 'reporter'
  } else if (authReportOutCollaborator.value) {
    return 'collaborator'
  }

  return null
})
const isViewable = computed(() => {
  if (isLoaded.value && reportOut.value) {
    return useReportOut().checkIfAuthCanView(reportOut.value)
  }
  return
})


//session recorder
const isSessionComplete = computed(() =>
  session.value?.status === 'completed' &&
  session.value?.transcription_status === 'completed' &&
  session.value?.recording_status === 'completed'
);

const statusClass = computed(() =>
  isSessionComplete.value ? 'bg-primary' : 'bg-gray-300'
);

const handleViewRecording = () => {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show();
  }
};


// methods
function fetch() {
  reportOutStore()
    .find(route.params.report_out_id.toString(), {
      eager_loads: [
        'reportOutReporters.reporter',
        'reportOutCollaborators.user.profile',
        'videoRoom',
        'todaysSession',
        'latestSession.attendances',
        'countdownTimer'
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  reportOutStore().listen(parseInt(route.params.report_out_id.toString()))
  fetch()
})
</script>
