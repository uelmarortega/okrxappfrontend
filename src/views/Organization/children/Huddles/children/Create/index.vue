<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'
import { authStore } from '@/stores/auth'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { format } from 'date-fns'

const menuItems = ref<{ name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'huddles.create.general'
  },
  {
    name: 'Members',
    link: 'huddles.create.members'
  },
  {
    name: 'Schedule',
    link: 'huddles.create.schedule'
  },
  {
    name: 'Team Purpose',
    link: 'huddles.create.purpose'
  },
  {
    name: 'Misc',
    link: 'huddles.create.misc'
  }
]

const moduleName = ref('Huddle')
const moduleList = ref('huddles.list')

const form: any = ref(
  new Form({
    name: null,
    department_id: null,
    coach_id: null,
    client_id: null,
    data_sharing: null,
    functional_team: null,
    team_name: null,
    manifesto: null,
    huddle_format: '1-3-5-model',
    task_priority_colors: { '1_big': '#0FBCF9', '3_medium': '#FFC048', '5_small': '#FA4D95' },
    passcode: null,
    weekends: true,
    weekdays: false,
    specific_days: false,
    members: [
      {
        user_id: authStore().user.user_id,
        member_report_duration: 2,
        role: 'leader',
        sort: 1
      }
    ],
    time: '07:30',
    default_duration_per_member: 2,
    remind: true,
    remind_minutes: 15,
    allow_notes: false,
    notify_users: true,
    start_automatically: false,
    huddle_tabs: ['kanban', 'top-3'],
    presenters_rotation_frequency: 'adhoc',
    presenters_rotation: 'loop',
    presenters_rotation_enabled: false,

    // schedule fields
    start_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: start_time,
    end_time: end_time,

    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
      { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
      { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
      { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
      { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
    ],

    eager_loads: ['schedule.authScheduleUser']
  })
)
</script>
