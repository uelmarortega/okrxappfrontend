<template>
  <div v-if="isViewable && winWinReport" class="h-full flex flex-col">
    <div class="grow flex">
      <div class="grow flex">
        <div class="flex-1 relative">
          <PerfectScrollbar class="!absolute w-full h-full flex flex-col">
            <div class="p-4">
              <BreadCrumb />
            </div>

            <div class="px-3 pb-3">
              <div class="bg-white rounded border flex dark:bg-black-700 dark:border-gray-600">
                <div class="p-3">
                  <TeamMemberAvatar :winWinReport="winWinReport" />
                </div>
                <div v-if="user" class="border-l grow flex flex-col dark:border-l-gray-600">
                  <div class="grow p-3 border-b flex items-center dark:border-b-gray-600">
                    <div class="text-lg font-semibold dark:text-white">
                      {{ user.profile?.full_name }}
                    </div>
                    <div class="ml-auto flex items-center"
                      :class="{ 'hidden': route.name == 'win_win_report.export_preview' }">
                      <SessionTimer class="mr-3" />
                      <!-- @vue-ignore -->
                      <CompleteWinWinVue class="mr-2" :win-win-report="winWinReport" :session="currentSession" />
                      <div>
                        <Button
                          v-if="useWinWinReport().checkIfAuthCanEdit(winWinReport) && winWinReport.status !== 'completed'"
                          v-tippy="{ content: 'Edit WIN:WIN' }"
                          :to="{ name: 'win_win_reports.edit', params: { win_win_report_id: winWinReport.win_win_report_id } }"
                          variant="light" class="mr-2 dark:!bg-black-600 dark:focus:ring-0 dark:border-gray-600 dark:text-white">
                          <Fa :icon="['fal', 'pen']" />
                        </Button>

                      </div>
                      <!-- in export view session controller should be excluded -->
                      <SessionControls v-if="role && route.name !== 'win_win_report.export_preview'" :role="role"
                        :sessionableId="winWinReport.win_win_report_id" sessionableType="win_win_report"
                        isNotRecurring :isChatDisabled="true" />
                    </div>
                  </div>
                  <div class="flex border-b dark:border-b-gray-600">
                    <div class="flex-1 p-3 border-r dark:border-r-gray-600">
                      <span class="text-gray-500 dark:text-black-400"> Position: </span>
                      <span class="font-semibold dark:text-black-400">
                        {{ user.profile?.role }}
                      </span>
                    </div>
                    <div class="flex-1 p-3 border-r dark:border-r-gray-600">
                      <span class="text-gray-500 dark:text-black-400"> Client: </span>
                      <div class="font-semibold dark:text-black-400">{{ client?.name || 'GoTeam Inc.' }}</div>
                    </div>
                    <div class="flex-1 p-3">
                      <span class="text-gray-500 dark:text-black-400"> Employment Start Date: </span>
                      <span class="font-semibold dark:text-black-400">
                        {{ useDateFormatter().formatDate(winWinReport.employment_date) }}
                      </span>
                    </div>
                  </div>
                  <div class="flex">
                    <div class="flex-1 p-3 border-r dark:border-r-gray-600">
                      <span class="text-gray-500"> Employment Category: </span>
                      <span class="font-semibold dark:text-black-400">
                        {{ user.employment_profile?.employment_category || '--' }}
                      </span>
                    </div>
                    <div class="flex-1 flex p-3 border-r dark:border-r-gray-600">
                      <div class="text-gray-500 dark:text-black-400">Reviewer / Facilitator:</div>
                      <Facilitator :winWinReport="winWinReport" />
                    </div>
                    <div class="flex-1 p-3">
                      <span class="text-gray-500 dark:text-black-400"> Period Covered (for this report): </span>
                      <span class="font-semibold dark:text-black-400">
                        {{ useDateFormatter().formatDate(winWinReport.period_start_date) }} -
                        {{ useDateFormatter().formatDate(winWinReport.period_end_date) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="grow px-3 pb-3 flex">
              <div class="relative grow flex flex-col">
                <div class="flex pb-3 items-center">
                  <div v-if="route.name === 'win_win_report.export_preview'">
                    <router-link :to="{ name: 'win_win_report.huddle_statistics', query: route.query }" custom
                      v-slot="{ route, href, navigate }">
                      <a v-tippy="{ content: 'Back to WIN:WIN', placement: 'bottom' }"
                        class="px-2 py-1 active:ring-2 focus:ring-2 rounded mr-2 dark:text-black-400 dark:hover:text-white" :href="href"
                        @click="(evt) => { navigate(evt) }">
                        <Fa :icon="['fal', 'arrow-left']" />
                      </a>
                    </router-link>
                  </div>
                  <Status :status="winWinReport.status" />
                  <div class="px-3 font-semibold dark:text-white">
                    {{ winWinReport.name }}
                  </div>
                </div>
                <div class="grow relative">
                  <router-view :winWinReport="winWinReport" :filterExportForm="filterExportForm" />
                </div>
              </div>
            </div>
          </PerfectScrollbar>
        </div>


        <!-- export macro pdf -->
        <!-- @vue-ignore -->
        <ExportMacro class="border-l dark:border-l-gray-600"
          v-if="winWinReportStore().isExportPdfExpanded || route.name === 'win_win_report.export_preview'"
          @filter-form-export="filterExport" :winWinReport="winWinReport" />

      </div>
      <div class="bg-white border-l relative w-[60px] dark:!border-l-gray-600 dark:bg-black-900" v-if="route.name != 'win_win_report.export_preview'">
        <Macros :winWinReport="winWinReport" class="macros" />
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
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import usePermission from '@/composables/usePermission'
import useWinWinReport from '@/composables/utils/WinWinReport/useWinWinReport'

// enums
import Model from '@/enum/modules/Model'

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'
import { sessionStore } from '@/stores/session/session'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'

// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Status from '@/components/atomic-design/atoms/Status.vue'

// relative components
import Macros from './components/Macros/index.vue'
import TeamMemberAvatar from './components/TeamMemberAvatar.vue'
import Facilitator from './components/Facilitator.vue'
import SessionControls from './components/SessionControls/index.vue'
import CompleteWinWinVue from './components/CompleteWinWin.vue'
// @ts-ignore
import ExportMacro from './components/Export/index.vue'
import { clientableStore } from '@/stores/clientable/clientable'
import { organizationStore } from '@/stores/organization/organization'

// states
const isLoaded = ref(false)
const route = useRoute()
const isViewable = ref()
const filterExportForm = ref({})

// computed
const winWinReport = computed(() =>
  winWinReportStore().entries.find(
    (i: any) => i.win_win_report_id == route.params.win_win_report_id
  )
)
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == winWinReport.value?.user_id)
)
const role = computed(() => {
  if (winWinReport.value?.user_id == authStore().user?.user_id) {
    return 'member'
  } else if (winWinReport.value?.facilitator_id == authStore().user?.user_id) {
    return 'facilitator'
  } else {
    return usePermission().isAdmin() || isObserver(authStore().user?.user_id) ? 'observer' : null
  }
})
const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === winWinReport.value?.win_win_report_id))
const client = computed(() => organizationStore().entries.find(i => i.organization_id === (clientable.value?.organization_id || winWinReport.value?.organization_id)))

const currentSession = computed(() =>
  sessionStore().entries.find((i) => i.sessionable_id == Number(route.params.win_win_report_id) && i.sessionable_type === Model.WinWinReport)
)

const videoRoom = computed(() =>
  videoRoomStore().entries.find(
    (i: any) =>
      i.video_roomable_id == currentSession.value?.sessionable_id &&
      i.video_roomable_type == currentSession.value?.sessionable_type
  )
)

// methods
function fetch() {
  winWinReportStore()
    .find(route.params.win_win_report_id.toString(), {
      eager_loads: [
        'user.profile',
        'user.employmentProfile',
        'user.loveLanguage',
        'user.birdProfile',
        'facilitator.profile',
        'winWinReportClient',
        'videoRoom.videoRoomUsers',
        'todaysSession',
        'latestSession',
        'tsdFeedback.tsdFeedbackForms',
        'schedule',
        'winWinClientPoc.user.profile',
        'acknowledgement'
      ],
      eager_load_counts: ['child'],
    })
    .then(() => {
      isLoaded.value = true
      isViewable.value = true
    })
    .catch(() => {
      isLoaded.value = true
      isViewable.value = false
    })
}

function fetchSession() {
  sessionStore()
    .get({
      params: {
        sessionable_id: Number(route.params.win_win_report_id),
        sessionable_type: Model.WinWinReport,
        eager_loads: ["attendances"]
      },
      use_fetch_history: true
    })
    .finally(() => {
    })
}

function filterExport(form: any) {
  filterExportForm.value = form
}

function isObserver(user_id: undefined | number) {
  if (user_id == null) {
    return false
  }

  const observer = videoRoomUserStore().entries.find((video_room_user) => {
    return video_room_user.video_room_id === videoRoom.value?.video_room_id && video_room_user.user_id === user_id && video_room_user.role === 'observer'
  })

  return observer != null
}

onMounted(async () => {
  winWinReportStore().listen(route.params.win_win_report_id.toString())
  fetch()
  fetchSession()
})

watch(() => route.params.win_win_report_id, () => {
  if (route.params.win_win_report_id) {
    fetch()
    fetchSession()
    // @ts-ignore
    winWinReportStore().isExportPdfExpanded = false
  }
})
</script>
