<template>
  <div v-permission="'Huddles.create'" possiblyRenderUnableToAccessPage>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" :store="huddleStore()"
      @successful="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'
import { authStore } from '@/stores/auth'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format } from 'date-fns'

//store
import { huddleStore } from '@/stores/huddle/huddle'
import { useRouter } from 'vue-router'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'

//types
import type { Huddle } from '@/types/Huddle/Huddle'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([
  {
    name: 'General',
    link: 'huddles.create.general',
    fields: [
      'name',
      'team_name',
      'department_id',
      'coach_id',
      'client_id',
      'client_data_sharing',
      'task_priority_format'
    ]
  },
  {
    name: 'Members',
    link: 'huddles.create.members',
    fields: ['members']
  },
  {
    name: 'Schedule',
    link: 'huddles.create.schedule',
    fields: [
      'start_date',
      'frequency',
      'frequency_number',
      'frequency_days',
      'frequency_on',
      'start_time',
      'end_time',
      'enable_reminder',
      'reminder_minutes',
      'default_report_minutes_per_member',
      'notify_users'
    ]
  },
  {
    name: 'Team Purpose',
    link: 'huddles.create.purpose',
    fields: ['team_purpose']
  },
  {
    name: 'Misc',
    link: 'huddles.create.misc',
    fields: ['rotation_enabled', 'rotation_frequency', 'rotation_type']
  }
])

const router = useRouter()
const moduleName = ref('Huddle')
const moduleList = ref('huddles.list')

const form: any = ref(
  new Form({
    //details
    name: null,
    team_name: null,
    team_purpose: null,
    client_data_sharing: 'only-client-facing-team-member',
    task_priority_format: '1-3-5-model',
    default_report_minutes_per_member: 2,
    rotation_enabled: false,
    rotation_type: 'loop',
    rotation_frequency: 'adhoc',
    members: [
      {
        user_id: authStore().user?.user_id,
        user: authStore().user,
        report_minutes: 2,
        role: 'leader',
        order: 1
      }
    ],

    department: null,
    department_id: null,

    coach: null,
    coach_id: null,

    client: null,
    client_id: null,

    // schedule fields
    start_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: start_time,
    end_time: end_time,

    //notifications
    enable_reminder: true,
    reminder_minutes: 15,
    allow_notes: false,
    start_automatically: false,
    notify_users: true,

    //frequency
    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
      { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
      { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
      { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
      { alias: 'F', name: 'Friday', day_of_week: 'day-6' }
    ],
    send_to: {
      microsoft: false,
      google: false,
    },
    task_frequency: 'daily',
    check_in_format: 'word_barometer'
  })
)

function handleSuccess(huddle: Huddle) {
  toast.success('Huddle Group successfully created.', {
    position: 'top-right',
  })
  router.push({ name: 'huddle', params: { huddle_id: huddle.huddle_id } })
}
</script>
