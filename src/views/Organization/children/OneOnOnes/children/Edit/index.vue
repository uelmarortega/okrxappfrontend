<template>
  <div v-if="isLoaded && oneOnOne"
    v-permission="useOneOnOne().checkIfAuthCanEdit(oneOnOne)"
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
    link: 'one_on_ones.edit.macro_timer',
    fields: [
      'macro.checkin.default_timer_in_minutes',
      'macro.agenda.default_timer_in_minutes',
      'macro.scoreboards.default_timer_in_minutes',
      'macro.action_items.default_timer_in_minutes',
    ]
  },
  // Disabling Macros Settings for now.
  // {
  //   name: 'Macro',
  //   link: 'one_on_ones.edit.macro',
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
      isLoaded.value = true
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
        const macro_details = (macro_name: MacroName, default_timer: number) => {
          const macro = one_on_one.macros.find((macro: { name: string }) => macro.name === macro_name)

          return {
            is_enabled: macro['is_enabled'],
            default_timer_in_minutes: macro['meta']['default_timer_in_minutes'] ?? default_timer
          }
        }

        form.value.macros.agenda = macro_details(MacroName.agenda, form.value.macros.agenda.default_timer_in_minutes)
        form.value.macros.checkin = macro_details(MacroName.checkin, form.value.macros.checkin.default_timer_in_minutes)
        form.value.macros.scoreboards = macro_details(MacroName.scoreboards, form.value.macros.scoreboards.default_timer_in_minutes)
        form.value.macros.action_items = macro_details(MacroName.action_items, form.value.macros.action_items.default_timer_in_minutes)
        form.value.macros.clear_a_path =  macro_details(MacroName.clear_a_path, form.value.macros.clear_a_path.default_timer_in_minutes)
        form.value.macros.frameworks = macro_details(MacroName.frameworks, form.value.macros.frameworks.default_timer_in_minutes)
        form.value.macros.top_priorities = macro_details(MacroName.top_priorities, form.value.macros.top_priorities.default_timer_in_minutes)
        form.value.macros.coaching = macro_details(MacroName.coaching, form.value.macros.coaching.default_timer_in_minutes)
        form.value.macros.room_history = macro_details(MacroName.room_history, form.value.macros.room_history.default_timer_in_minutes)
        form.value.macros.notes = macro_details(MacroName.notes, form.value.macros.notes.default_timer_in_minutes)
      }
    })
    .catch((error: any) => {
      console.error('error fetching 1:1', error)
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
