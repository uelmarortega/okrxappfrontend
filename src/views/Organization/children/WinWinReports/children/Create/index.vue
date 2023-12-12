<template>
  <div v-permission="'WIN:WIN Reports.create'" possiblyRenderUnableToAccessPage>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form"
      :store="winWinReportStore()" @successful="(data) =>
        router.push({
          name: 'win_win_report',
          params: { win_win_report_id: data.win_win_report_id }
        })
        " />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue'
import Form from '@/lib/Form'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

//store
import { winWinReportStore } from '@/stores/win_win/win_win_report'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'
import { useRouter } from 'vue-router'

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
    fields: ['start_date', 'start_time', 'end_time']
  },
  {
    name: 'Feedback Forms',
    link: 'win_win_reports.create.feedback_forms',
    fields: ['win_win_feedback_forms']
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
    status: 'on-schedule',
    name: null,
    role: '',
    review_type: null,
    client_id: null,
    user_id: null,
    facilitator_id: null,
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

    add_client_poc: false,
    client_poc_is_existing_user: true,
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

function fetchTemplates() {
  tsdFeedbackStore()
    .get({
      params: {
        status: 'published',
        is_template: 1,
      }
    }).then((template) => {
      form.value.templates = template.data.map((template: { name: string; tsd_feedback_id: string }) => {
        return { label: template.name, value: template.tsd_feedback_id }
      })

      form.value.tsd_feedback_id = template.data[0]['tsd_feedback_id']
      console.log(form.value.tsd_feedback_id)
    }).catch(error => {
      console.log('error fetching tsd templates', error)
    })
}

onMounted(() => {
  fetchTemplates()
})
</script>
