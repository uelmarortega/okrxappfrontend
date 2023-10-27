<template>
  <div>
    <Create
      :menus="menuItems"
      :module-name="moduleName"
      :module-list="moduleList"
      :form="form"
      :store="oneOnOneStore()"
      @successful="
        (data) =>
          router.push({ name: 'one_on_ones', params: { one_on_one_id: data.one_on_one_id } })
      "
    />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import Form from '@/lib/Form'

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
    fields: ['name', 'description', 'client_id', 'name', 'leader_user_id', 'member_user_id']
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
    link: 'one_on_ones.create.macro',
    fields: [
      'enable_agenda',
      'enable_checkin',
      'enable_scoreboards',
      'enable_top_priorities',
      'enable_clear_a_path',
      'enable_notes',
      'enable_coaching',
      'enable_room_history',
      'enable_frameworks',
      'enable_kpi',
      'enable_power_moves',
      'enable_message_broadcast',
      'enable_calendar'
    ]
  }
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
    description: null,
    client_id: null,

    leader_user_id: null,
    member_user_id: null,
    observers: null,

    enable_reminder: true,
    remind_minutes: 15,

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

    enable_agenda: true,
    enable_checkin: true,
    enable_scoreboards: true,
    enable_top_priorities: true,
    enable_clear_a_path: true,
    enable_notes: true,
    enable_coaching: true,
    enable_room_history: true,
    enable_frameworks: true,
    enable_kpi: false,
    enable_power_moves: false,
    enable_message_broadcast: true,
    enable_calendar: false
  })
)
</script>
