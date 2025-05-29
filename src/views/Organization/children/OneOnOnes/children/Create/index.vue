<template>
  <div v-permission="'1:1 Meetings.create'" possiblyRenderUnableToAccessPage>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" :store="oneOnOneStore()"
      @successful="redirect" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format } from 'date-fns'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRouter } from 'vue-router'
import { macrosStore } from '@/stores/macro/macros'
import MacroName from '@/enum/modules/macro/MacroName'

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
  /**
   * Disabling macros settings for now.
   */
  {
    name: 'Macro',
    link: 'one_on_ones.create.macro',
    fields: [
      'macros.agenda.is_enabled',
      'macros.checkin.is_enabled',
      'macros.scoreboards.is_enabled',
      'macros.retro_stats.is_enabled',
      'macros.top_priorities.is_enabled',
      'macros.frameworks.is_enabled',
      'macros.coaching_log.is_enabled',
      'macros.power_hour.is_enabled',
      'macros.room_history.is_enabled',
      'macros.teramind.is_enabled',
      'macros.checkin.default_timer_in_minutes',
      'macros.agenda.default_timer_in_minutes',
      'macros.scoreboards.default_timer_in_minutes',
    ]
  },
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
    send_to: null,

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
    }
  })
)
function redirect(data: any) {
  toast.success('1-on-1 Meeting Room Created', {
    position: 'top-right',
  })
  router.push({ name: 'one_on_one', params: { one_on_one_id: data.one_on_one_id } })
}

function fetchMacros() {
  macrosStore().get({
    params: {
      macroable_id: '',
      macroable_type: '',
      is_enabled: 1,
      not_paginated: true,
    }
  })
    .then((data) => {
      const getEnumKeyByValue = <T extends Record<string, string>>(enumObj: T, value: string): keyof T | undefined => {
        return (Object.keys(enumObj) as Array<keyof T>).find(key => enumObj[key] === value);
      }

      for (let macro of data.data.filter((macro: any) => ![MacroName.checkin, MacroName.agenda, MacroName.scoreboards].includes(macro.name))) {
        const macroAlias = getEnumKeyByValue(MacroName, macro.name)
        if (macroAlias) {
          form.value.macros[macroAlias] = {
            is_enabled: macro.is_enabled,
            default_timer_in_minutes: null,
          }
        }
      }
    })
}

onMounted(() => {
  fetchMacros()
})
</script>
