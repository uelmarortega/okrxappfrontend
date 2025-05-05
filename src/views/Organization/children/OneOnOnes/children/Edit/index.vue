<template>
  <div v-if="isLoaded && oneOnOne" v-permission="useOneOnOne().checkIfAuthCanEdit(oneOnOne)"
    possiblyRenderUnableToAccessPage>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" :title="title"
      @delete="handleDelete" :show-save-button="false" />
  </div>
</template>

<script setup lang="ts">
// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'

// dependencies
import { ref, onMounted, computed } from 'vue'
import Form from '@/lib/Form'
import Swal from 'sweetalert2'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRoute, useRouter } from 'vue-router'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'

//types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

//enum
import MacroName from '@/enum/modules/macro/MacroName'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

//data
const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'one_on_ones.edit.general',
    fields: ['name', 'description', 'client_id', 'leader_user_id', 'member_user_id']
  },
  {
    name: 'Schedule',
    link: 'one_on_ones.edit.schedule',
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
    link: 'one_on_ones.edit.macro',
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

const route = useRoute()
const router = useRouter()
const moduleName = ref('OneOnOne')
const title = ref('1-on-1')
const moduleList = ref('one_on_ones.list')

// state
const isLoaded = ref(false)
const form: any = ref(
  new Form({
    id: null,
    name: null,
    description: null,
    client: null,
    client_id: null,

    one_on_one_users: null,

    leader: null,
    leader_user_id: null,

    member: null,
    member_user_id: null,
    observers: [],

    schedule_id: null,
    start_time: '',
    end_time: '',
    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [],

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
      coaching_log: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      room_history: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      teramind: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      power_hour: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
      retro_stats: {
        is_enabled: true,
        default_timer_in_minutes: null,
      },
    }
  })
)

// computed
const oneOnOne = computed(() => oneOnOneStore().entries.find(i => i.one_on_one_id === Number(route.params.one_on_one_id)))

//functions
function fetchOneOnOne() {
  isLoaded.value = false
  oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: [
        'oneOnOneClient.organization',
        'oneOnOneUsers.user.profile',
        'oneOnOneUsers.user.positions',
        'schedule.scheduleIntegration',
        'macros',
      ]
    })
    .then((one_on_one: any) => {
      form.value.id = one_on_one.one_on_one_id
      form.value.name = one_on_one.name
      form.value.description = one_on_one.description

      if (one_on_one.one_on_one_users) {
        const participants = one_on_one.one_on_one_users
          .map((one_on_one_users: OneOnOneUser) => {
            return {
              ...one_on_one_users,
              ...one_on_one_users.user,
            }
          })

        form.value.update({
          one_on_one_users: participants,
        })

        form.value.leader = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'leader')
        form.value.leader_user_id = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'leader')['one_on_one_user_id']
        form.value.member = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'member')
        form.value.member_user_id = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'member')['one_on_one_user_id']
      }

      if (one_on_one.one_on_one_client) {
        form.value.client = one_on_one.one_on_one_client
        form.value.client_id = one_on_one.one_on_one_client.organization_id
      }

      if (one_on_one.macros) {
        console.log(one_on_one.macros)
        const macro_details = (macro_name: MacroName, default_values: { is_enabled: boolean, default_timer_in_minutes: number }) => {
          const macro = one_on_one.macros.find((macro: { name: string }) => macro.name === macro_name)

          if (!macro) {
            return default_values
          }

          return {
            is_enabled: macro['is_enabled'] ?? true,
            default_timer_in_minutes: macro['meta']?.default_timer_in_minutes ?? default_values.default_timer_in_minutes
          }
        }

        form.value.macros.agenda = macro_details(MacroName.agenda, form.value.macros.agenda)
        form.value.macros.checkin = macro_details(MacroName.checkin, form.value.macros.checkin)
        form.value.macros.scoreboards = macro_details(MacroName.scoreboards, form.value.macros.scoreboards)
        form.value.macros.frameworks = macro_details(MacroName.frameworks, form.value.macros.frameworks)
        form.value.macros.top_priorities = macro_details(MacroName.top_priorities, form.value.macros.top_priorities)
        form.value.macros.coaching_log = macro_details(MacroName.coaching_log, form.value.macros.coaching_log)
        form.value.macros.room_history = macro_details(MacroName.room_history, form.value.macros.room_history)
        form.value.macros.retro_stats = macro_details(MacroName.retro_stats, form.value.macros.retro_stats)
        form.value.macros.teramind = macro_details(MacroName.teramind, form.value.macros.teramind)
        form.value.macros.power_hour = macro_details(MacroName.power_hour, form.value.macros.power_hour)
      }
    })
    .catch((error: any) => {
      console.error('error fetching 1:1', error)
    })
    .finally(() => {
      isLoaded.value = true
    })
}

function handleDelete() {
  Swal.fire({
    title: `You are about to archive ${form.value.name}.`,
    text: 'This 1-on-1 meeting will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      oneOnOneStore()
        .delete(Number(route.params.one_on_one_id))
        .then(() => {
          scheduleIntegrationStore().clear()
          router.push({ name: 'one-on-ones' })
        })
      Swal.close()
    }
  })
}

onMounted(() => fetchOneOnOne())
</script>
