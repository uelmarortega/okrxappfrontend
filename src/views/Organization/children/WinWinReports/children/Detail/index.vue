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
              <div class="bg-white rounded border flex">
                <div class="p-3">
                  <TeamMemberAvatar :winWinReport="winWinReport" />
                </div>
                <div v-if="user" class="border-l grow flex flex-col">
                  <div class="grow p-3 border-b flex items-center">
                    <div class="text-lg font-semibold">
                      {{ user.profile?.full_name }}
                    </div>
                    <div v-if="route.name != 'win_win_report.export_preview'" class="ml-3">
                      <!-- @vue-ignore -->
                      <button class="py-1 px-2 text-md focus:outline-none  rounded text-center border border-[#D8DBE2]"
                        :class="winWinReportStore().isExportPdfExpanded ? 'focus:ring-blue-300 focus:ring-2 text-white border-primary bg-primary' : 'focus:ring-gray-300 focus:ring-2 text-gray-500 border-gray-500 bg-white'"
                        @click="expandExport()">
                        <Fa class="mr-2" :icon="['fal', 'download']" />
                        Export
                      </button>

                    </div>
                    <div class="ml-auto flex items-center">
                      <SessionTimer class="mr-3" />
                      <CompleteWinWinVue class="mr-2" :win-win-report="winWinReport"
                        v-if="route.name != 'win_win_report.export_preview'" />
                      <div v-if="route.name != 'win_win_report.export_preview'">
                        <Button v-if="useWinWinReport().checkIfAuthCanEdit(winWinReport)"
                          :to="{ name: 'win_win_reports.edit', params: { win_win_report_id: winWinReport.win_win_report_id } }"
                          variant="light" class="mr-2">
                          <Fa :icon="['fal', 'pen']" class="mr-2" />
                          Edit
                        </Button>
                      </div>
                      <SessionControls v-if="role" :role="role" :sessionableId="winWinReport.win_win_report_id"
                        sessionableType="win_win_report" isNotRecurring />
                    </div>
                  </div>
                  <div class="flex border-b">
                    <div class="flex-1 p-3 border-r">
                      <span class="text-gray-500"> Position: </span>
                      <span class="font-semibold">
                        {{ user.profile?.role }}
                      </span>
                    </div>
                    <div class="flex-1 p-3 border-r">
                      <span class="text-gray-500"> Client: </span>
                      <span class="font-semibold"> GoTeam Inc. </span>
                    </div>
                    <div class="flex-1 p-3">
                      <span class="text-gray-500"> Employment Start Date: </span>
                      <span class="font-semibold">
                        {{ useDateFormatter().formatDate(winWinReport.employment_date) }}
                      </span>
                    </div>
                  </div>
                  <div class="flex">
                    <div class="flex-1 p-3 border-r">
                      <span class="text-gray-500"> Employment Category: </span>
                      <span class="font-semibold">
                        {{ user.employment_profile?.employment_category || '--' }}
                      </span>
                    </div>
                    <div class="flex-1 flex p-3 border-r">
                      <div class="text-gray-500">Reviewer / Facilitator:</div>
                      <Facilitator :winWinReport="winWinReport" />
                    </div>
                    <div class="flex-1 p-3">
                      <span class="text-gray-500"> Period Covered (for this report): </span>
                      <span class="font-semibold">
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
                        class="px-2 py-1 active:ring-2 focus:ring-2 rounded mr-2" :href="href"
                        @click="(evt) => { navigate(evt) }">
                        <Fa :icon="['fal', 'arrow-left']" />
                      </a>
                    </router-link>
                  </div>
                  <Status :status="winWinReport.status" />
                  <div class="px-3 font-semibold">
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
        <ExportMacro class="border-l"
          v-if="winWinReportStore().isExportPdfExpanded || route.name === 'win_win_report.export_preview'"
          @filter-form-export="filterExport" :winWinReport="winWinReport" />

      </div>
      <div class="bg-white border-l relative w-[60px]">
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

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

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
    return usePermission().isAdmin() ? 'observer' : null
  }
})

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
        'videoRoom',
        'todaysSession',
        'latestSession',
        'tsdFeedback',
        'schedule',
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

function expandExport() {
  // @ts-ignore
  winWinReportStore().toggleExport()
}

function filterExport(form: any) {
  filterExportForm.value = form
}


onMounted(async () => {
  winWinReportStore().listen(route.params.win_win_report_id.toString())
  fetch()
})

watch(
  () => route.params.win_win_report_id,
  () => {
    // @ts-ignore
    winWinReportStore().isExportPdfExpanded = false
  }
)
</script>
