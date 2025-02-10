<template>
  <div v-permission="'WIN:WIN Reports.create'" possiblyRenderUnableToAccessPage>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form"
      :store="winWinReportStore()" @successful="redirectToWinWinEdit">
      <template v-slot:action_button>
        <div class="flex items-center justify-center">
          <button type="button" @click="initiateWinWinReport" :disabled="form.busy" class="w-11/12 py-1.5 text-base text-center
         bg-emerald-400 text-white rounded hover:bg-emerald-500 disabled:bg-green-300">
            <spinner class="inline-block mr-2" v-if="form.busy" />
            <Fa :icon="['fal', 'play']" v-else class="mr-1" />
            Initiate WIN:WIN Agreement
          </button>
        </div>
      </template>
    </Create>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

//store
import { winWinReportStore } from '@/stores/win_win/win_win_report'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'win_win_reports.create.general',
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
    link: 'win_win_reports.create.schedule',
    fields: ['start_date', 'start_time', 'end_time', 'one_on_one_id']
  },
  {
    name: 'Feedback Forms',
    link: 'win_win_reports.create.feedback_forms',
    fields: []
  },
  {
    name: 'Components',
    link: 'win_win_reports.create.components',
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
const moduleName = ref('WIN:WIN Agreement')
const moduleList = ref('win_win_reports.list')

const form: any = ref(
  new Form({
    status: 'draft',
    name: null,
    role: '',
    review_type: null,

    client: null,
    client_id: null,
    client_data_sharing: null,

    user: null,
    user_id: null,

    facilitator: null,
    facilitator_id: null,

    observer_users: [],
    observers: [],

    templates: [],
    tsd_feedback_id: null,

    employment_date: null,
    period_start_date: null,
    period_end_date: null,

    is_during_1on1: true,
    one_on_one_id: null,

    start_date: null,
    start_time: start_time,
    end_time: end_time,
    frequency: 'quarterly',
    days_reminder: 14,
    send_to: {
      microsoft: false,
      google: false,
    },

    add_client_poc: false,
    client_poc_is_existing_user: true,
    client_poc_user_id: null,
    client_poc_first_name: null,
    client_poc_last_name: null,
    client_poc_role: null,
    client_poc_email: null,

    tsd_feedback_forms: [],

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

    call_to_action_format: 'textarea',
    is_win_win_recurring: false,
    recurrences: [],
    recurrences_format: null, // specific_dates, 1-3-5
  })
)

async function fetchTemplates() {
  await axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/tsd_feedbacks`, {
      params: {
        status: 'published',
        is_template: 1,
        eager_loads: ['tsdFeedbackForms.form']
      }
    })
    .then((templates) => {
      form.value.templates = templates.data.data

      form.value.tsd_feedback_id = templates.data.data[0]['tsd_feedback_id'].toString()
    })
    .catch((error) => {
      console.error('error fetching tsd templates', error)
    })
}

function initiateWinWinReport() {
  form.value.status = 'on-schedule'

  winWinReportStore()
    .post(form.value)
    .then((result: any) => {
      router.push({
        name: 'win_win_report',
        params: { win_win_report_id: result.win_win_report_id }
      })
    })
    .catch(() => {
      toast.error('Failed to initiate Win:Win.', {
        position: 'top-right',
      })
      form.value.status = 'draft'
    })
}

function redirectToWinWinEdit(data: any) {
  router.push({
    name: 'win_win_reports.edit',
    params: { win_win_report_id: data.win_win_report_id }
  })
}

onMounted(() => {
  fetchTemplates()
})
</script>
