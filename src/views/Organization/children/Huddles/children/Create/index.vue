<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { addMinutes, format, roundToNearestMinutes } from 'date-fns';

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
const start_time = roundToNearestMinutes(new Date(), { nearestTo: 5 })
const end_time = addMinutes(start_time, 30)

const form: any = ref(
  new Form({
    name: null,
    department_id: null,
    coach_id: null,
    client_id: null,
    start_date: null,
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
    members: [],
    days: {
      days: [
        { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
        { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
        { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
        { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
        { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
        { alias: 'Sa', name: 'Saturday', day_of_week: 'day-7' },
        { alias: 'Su', name: 'Sunday', day_of_week: 'day-1' }
      ]
    },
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
    start_time: format(start_time, 'HH:mm:ss'),
    end_time: format(end_time, 'HH:mm:ss'),
    frequency: null,
    frequency_number: 1,
    frequency_days: null,
    frequency_on: null,
    is_recurring: true,
    eager_loads: ['schedule.authScheduleUser']
  })
)
</script>
