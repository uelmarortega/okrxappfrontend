<template>
  <NotEditablePage v-if="winWinReport?.status === 'completed'" />
  <div v-else-if="isLoaded && winWinReport" v-permission="useWinWinReport().checkIfAuthCanEdit(winWinReport)"
    possiblyRenderUnableToAccessPage>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" :title="title"
      @submit="handleSubmit" @delete="handleDelete">
      <template v-slot:action_button>
        <div class="flex items-center justify-center">
          <button type="button" v-if="status === 'draft'" @click="handleSubmit(true)" :disabled="form.busy" class="w-11/12 py-1.5 text-base text-center
         bg-emerald-400 text-white rounded hover:bg-emerald-500 disabled:bg-green-300">
            <spinner class="inline-block mr-2" v-if="form.busy" />
            <Fa :icon="['fal', 'play']" v-else class="mr-1" />
            Initiate WIN:WIN Agreement
          </button>
          <RouterLink v-else
            :to="{ name: 'win_win_report', params: { win_win_report_id: winWinReport.win_win_report_id } }">
            <button type="button" class="px-2 py-1.5 text-base text-center
         bg-gray-100 text-gray-600 border rounded border-gray-300 hover:bg-gray-300 dark:bg-primary dark:text-white dark:border-gray-600">
              <Fa :icon="['fal', 'eye']" class="mr-1" />
              View WIN:WIN Agreement
            </button>
          </RouterLink>
        </div>
      </template>
    </Update>
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'
import { Spinner } from 'flowbite-vue'
import Swal from 'sweetalert2'
import { useRouter, useRoute } from 'vue-router'

// composables
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import useWinWinReport from '@/composables/utils/WinWinReport/useWinWinReport'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import NotEditablePage from '@/components/atomic-design/atoms/NotEditablePage.vue'

//store
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'

//type
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'win_win_reports.edit.general',
    fields: [
      'status',
      'name',
      'review_type',
      'client_id',
      'role',
      'user_id',
      'facilitator_id',
      'employment_date',
      'period_start_date',
      'period_end_date'
    ]
  },
  {
    name: 'Schedule',
    link: 'win_win_reports.edit.schedule',
    fields: ['start_date', 'start_time', 'end_time', 'one_on_one_id']
  },
  {
    name: 'Feedback Forms',
    link: 'win_win_reports.edit.feedback_forms',
    fields: ['win_win_feedback_forms']
  },
  {
    name: 'Components',
    link: 'win_win_reports.edit.components',
    fields: [
      'huddle_setting.huddle_id',
      'huddle_setting.is_all_huddles_selected',
      'huddle_setting.scope',
      'huddle_setting.start_date',
      'huddle_setting.end_date',
      'scoreboard_setting.huddle_id',
      'scoreboard_setting.is_all_huddles_selected',
      'scoreboard_setting.scope',
      'scoreboard_setting.start_date',
      'scoreboard_setting.end_date',
      'scoreboard_setting.ownership',
    ]
  }
]

const router = useRouter()
const route = useRoute()
const moduleName = ref('WIN:WIN Agreement')
const moduleList = ref('win_win_reports.list')
const title = ref('Win:Win Report')
const status = ref()

// state
const isLoaded = ref(false)
const form: any = ref(
  new Form({
    status: 'on-schedule',
    name: null,
    role: 'Unassigned',
    review_type: null,
    organization_id: null,

    tsd_feedback: null,
    tsd_feedback_id: null,
    client_data_sharing: '',

    user: null,
    user_id: null,

    facilitator: null,
    facilitator_id: null,

    observers: null,
    observers_id: [],

    client: null,
    client_id: null,

    employment_date: null,
    period_start_date: null,
    period_end_date: null,

    is_during_1on1: true,
    one_on_one_id: null,

    schedule_id: null,
    start_date: null,
    start_time: start_time,
    end_time: end_time,
    frequency: 'quarterly',
    days_reminder: 14,

    add_client_poc: false,
    client_poc_is_existing_user: true,
    client_poc_user: null,
    client_poc_user_id: null,
    client_poc_first_name: null,
    client_poc_last_name: null,
    client_poc_role: null,
    client_poc_email: null,

    win_win_feedback_forms: [],

    huddle_setting: {
      huddle_id: null,
      is_all_huddles_selected: true,
      scope: 'all-time',
      start_date: null,
      end_date: null
    },

    scoreboard_setting: {
      huddle_id: null,
      is_all_huddles_selected: true,
      scope: 'all-time',
      start_date: null,
      end_date: null,
      ownership: 'individual',
    },

    call_to_action_format: 'textarea'
  })
)

// computed
const winWinReport = computed(() => winWinReportStore().entries.find(i => i.win_win_report_id === Number(route.params.win_win_report_id)))

//function
function fetchWinWin() {
  isLoaded.value = false
  winWinReportStore()
    .find(route.params.win_win_report_id.toString(), {
      eager_loads: [
        'winWinReportClient.organization',
        'winWinClientPoc.user.profile',
        'tsdFeedback.tsdFeedbackForms.tsdFeedbackFormUsers.user.profile',
        'tsdFeedback.tsdFeedbackForms.form',
        'oneOnOne.schedule',
        'user.profile',
        'user.positions',
        'user.goTeamOrganizationUser',
        'facilitator.profile',
        'facilitator.positions',
        'schedule.scheduleIntegration',
        'videoRoom.videoRoomUsers.user.profile',
      ]
    })
    .then((win_win_report: any) => {
      isLoaded.value = true
      status.value = win_win_report.status
      form.value.update({
        status: win_win_report.status,
        name: win_win_report.name,
        organization_id: win_win_report.organization_id,
        role: win_win_report.role,
        review_type: win_win_report.review_type,
        user: win_win_report.user,
        user_id: win_win_report.user_id,
        facilitator: win_win_report.facilitator,
        facilitator_id: win_win_report.facilitator_id,
        huddle_setting: win_win_report.huddle_setting,
        scoreboard_setting: win_win_report.scoreboard_setting,
        employment_date: win_win_report.employment_date,
        period_start_date: win_win_report.period_start_date,
        period_end_date: win_win_report.period_end_date,
        is_during_1on1: win_win_report.is_during_1on1
      })

      if (win_win_report.win_win_client_poc) {
        form.value.add_client_poc = true
        if (win_win_report.win_win_client_poc.user_id) {
          form.value.client_poc_is_existing_user = true
          form.value.client_poc_user_id = win_win_report.win_win_client_poc.user_id
          form.value.client_poc_user = win_win_report.win_win_client_poc.user
        } else {
          form.value.client_poc_is_existing_user = false
          form.value.client_poc_first_name = win_win_report.win_win_client_poc.first_name
          form.value.client_poc_last_name = win_win_report.win_win_client_poc.last_name
          form.value.client_poc_role = win_win_report.win_win_client_poc.role
          form.value.client_poc_email = win_win_report.win_win_client_poc.email
        }
      }

      if (win_win_report.tsd_feedback) {
        form.value.tsd_feedback = win_win_report.tsd_feedback
        form.value.tsd_feedback_id = win_win_report.tsd_feedback_id
      }

      if (win_win_report.one_on_one) {
        form.value.one_on_one = win_win_report.one_on_one
        form.value.one_on_one_id = win_win_report.one_on_one_id
      }

      if (win_win_report.win_win_report_client) {
        form.value.update({
          client: win_win_report.win_win_report_client.client,
          client_id: win_win_report.win_win_report_client.organization_id,
          client_data_sharing: win_win_report.win_win_report_client.client_data_sharing == 'all-info'
        })
      }

      if (win_win_report.video_room?.video_room_users) {
        const observers = win_win_report.video_room?.video_room_users
          .filter((video_room_user: { role: string }) => video_room_user.role === 'observer')
          .map((video_room_user: { user: any }) => {
            return {user: video_room_user.user}
          })
        form.value.update({
          observers: observers,
          observers_id: observers.map((user: { user: { user_id: number } }) => user.user.user_id)
        })
      }

      if (win_win_report.schedule) {
        form.value.update({
          schedule_id: win_win_report.schedule.schedule_id,
          start_date: win_win_report.schedule.start_date,
          start_time: win_win_report.schedule.start_time,
          end_time: win_win_report.schedule.end_time,
        })
      }

      if (win_win_report.tsd_feedback?.tsd_feedback_forms) {
        form.value.win_win_feedback_forms = win_win_report.tsd_feedback?.tsd_feedback_forms.map((form: TsdFeedbackForm) => {
          return form.tsd_feedback_form_users?.map(users => {
            return {
              is_auto_assign_facilitator: form.is_auto_assign_facilitator,
              is_auto_assign_member: form.is_auto_assign_member,
              is_enabled: form.is_enabled,
              user: users.user
            }
          })
        }).flat()
      }
    })
    .catch((error: any) => {
      console.error('error fetching win win', error)
      isLoaded.value = true
    })
}

function handleSubmit(initiate = false) {
  if (initiate || winWinReport.value?.status == 'on-schedule') {
    form.value.status = 'on-schedule'
  } else {
    form.value.status = 'draft'
  }

  form.value.client_data_sharing = form.value.client_data_sharing ? 'all-info' : null

  winWinReportStore()
    .patch(
      Number(route.params.win_win_report_id),
      form.value
    )
    .then((result: any) => {
      if (form.value.status === 'on-schedule') {
        router.push({
          name: 'win_win_report',
          params: { win_win_report_id: result.win_win_report_id }
        })
      }

      toast.success('Win:Win Report successfully updated.', {
        position: 'top-right',
      })
    })
    .catch(error => {
      console.error('error in updating win:win', error)
      form.value.status = 'draft'
    })
}

function handleDelete() {
  Swal.fire({
    title: `You are about to archive ${form.value.name}.`,
    text: 'This WIN:WIN Agreement will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      winWinReportStore()
        .delete(Number(route.params.win_win_report_id))
        .then(() => {
          scheduleIntegrationStore().clear()
          router.push({ name: 'win_win_reports' })
        })
      Swal.close()
    }
  })
}

onMounted(() => fetchWinWin())
</script>
