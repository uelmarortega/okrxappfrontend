<template>
  <div v-permission="'1:1 Meetings.create'" possiblyRenderUnableToAccessPage>
    <Create
      :menus="menuItems"
      :module-name="moduleName"
      :module-list="moduleList"
      :form="form"
      :store="oneOnOneStore()"
      @successful="redirect"
    />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format } from 'date-fns'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRouter } from 'vue-router'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'one_on_ones.create.general',
    fields: ['name', 'description', 'client_id', 'leader_user_id', 'member_user_id']
  },
  {
    name: 'Schedule',
    link: 'one_on_ones.create.schedule',
    fields: [
      'start_date',
      'start_time',
      'end_time',
      'frequency',
      'frequency_on',
      'frequency_number',
      'frequency_days'
    ]
  },
  {
    name: 'Macro',
    link: 'one_on_ones.create.macro_timer',
    fields: [
      'macro.checkin.default_timer_in_minutes',
      'macro.agenda.default_timer_in_minutes',
      'macro.scoreboards.default_timer_in_minutes',
      'macro.action_items.default_timer_in_minutes',
    ]
  },
  /**
   * Disabling macros settings for now.
   */
  // {
  //   name: 'Macro',
  //   link: 'one_on_ones.create.macro',
  //   fields: [
  //     'macros.agenda',
  //     'macros.checkin',
  //     'macros.scoreboards',
  //     'macros.top_priorities',
  //     'macros.clear_a_path',
  //     'macros.notes',
  //     'macros.coaching',
  //     'macros.room_history',
  //     'macros.frameworks',
  //     'macros.kpi',
  //     'macros.power_moves',
  //     'macros.calendar'
  //   ]
  // }
]

const router = useRouter()
const moduleName = ref('1:1 Meeting Room')
const moduleList = ref('one_on_ones.list')

function dayInitial() {
  let dayToday = format(new Date(), 'iiiiii')

  return !['Th', 'Sa', 'Su'].includes(dayToday) ? dayToday.charAt(0) : dayToday
}

const form: any = ref(
  new Form({
    name: null,
    enableAutogenerate: true,
    description: null,
    client: null,
    client_id: null,
    client_data_sharing: null,

    leader: null,
    leader_user_id: null,
    member: null,
    member_user_id: null,

    observer_users: [],
    observers: [],

    enable_reminder: true,
    reminder_minutes: 15,

    start_date: format(new Date(), 'yyyy-MM-dd'),
    start_time: start_time,
    end_time: end_time,

    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [
      {
        alias: dayInitial(),
        name: format(new Date(), 'iiii'),
        day_of_week: 'day-' + format(new Date(), 'e')
      }
    ],
    send_to: {
      microsoft: false,
      google: false,
    },

    macros: {
      checkin: {
        is_enabled: true,
        default_timer_in_minutes: 5,
      },
      agenda: {
        is_enabled: true,
        default_timer_in_minutes: 5,
      },
      scoreboards: {
        is_enabled: true,
        default_timer_in_minutes: 15,
      },
      action_items: {
        is_enabled: true,
        default_timer_in_minutes: 5,
      },
      clear_a_path: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      frameworks: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      top_priorities: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      coaching: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      room_history: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      notes: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
    }
  })
)
function redirect(data: any) {
  toast.success('1-on-1 Meeting Room Created')
  router.push({ name: 'one_on_one', params: { one_on_one_id: data.one_on_one_id } })
}
</script>
