<template>
  <div v-if="isViewable" v-permission:test="'1:1 Meetings.update-own|1:1 Meetings.update-all'" possiblyRenderUnableToAccessPage>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :form="form" :title="title"
      @submit="handleSubmit" @delete="handleDelete" />
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, computed } from 'vue'
import Form from '@/lib/Form'
import Swal from 'sweetalert2'

//store
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRoute, useRouter } from 'vue-router'

//types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

//enum
import MacroName from '@/enum/modules/macro/MacroName'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

//data
const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([])
menuItems.value = [
  {
    name: 'Details',
    link: 'one_on_ones.edit.detail',
    fields: ['name', 'description', 'client_id', 'leader_user_id', 'member_user_id', 'start_time', 'end_time']
  },
  {
    name: 'Macro',
    link: 'one_on_ones.edit.macro',
    fields: [
      'macros.agenda',
      'macros.checkin',
      'macros.scoreboards',
      'macros.top_priorities',
      'macros.clear_a_path',
      'macros.notes',
      'macros.coaching',
      'macros.room_history',
      'macros.frameworks',
      'macros.kpi',
      'macros.power_moves',
      'macros.calendar'
    ]
  }
]

// state
const isLoaded = ref(false)
const route = useRoute()
const router = useRouter()
const moduleName = ref('OneOnOne')
const title = ref('')
const moduleList = ref('one_on_ones.list')

const form: any = ref(
  new Form({
    description: null,
    client: null,
    client_id: null,

    one_on_one_users: null,
    leader_user_id: null,
    member_user_id: null,
    observers: [],

    start_time: '',
    end_time: '',

    is_recurring: true,
    frequency: 'week',
    frequency_number: 1,
    frequency_on: null,
    frequency_days: [],

    macros: {
      checkin: true,
      agenda: true,
      scoreboards: true,
      clear_a_path: true,
      frameworks: true,
      top_priorities: true,
      coaching: true,
      room_history: true,
      notes: true,
    }
  })
)

// computed
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value)
  }
  return
})


//functions
function fetchOneOnOne() {
  isLoaded.value = false
  oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      eager_loads: [
        'oneOnOneClient.organization',
        'oneOnOneUsers.user.profile',
        'oneOnOneUsers.user.positions',
        'schedule',
        'macros'
      ]
    })
    .then((one_on_one: any) => {
      isLoaded.value = true
      title.value = `: ${one_on_one.name}`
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

        form.value.leader_user_id = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'leader')['one_on_one_user_id']
        form.value.member_user_id = one_on_one.one_on_one_users.find((user: { role: string }) => user.role === 'member')['one_on_one_user_id']
      }

      if (one_on_one.one_on_one_client) {
        form.value.client = one_on_one.one_on_one_client.client
        form.value.client_id = one_on_one.one_on_one_client.organization_id
      }

      form.value.start_time = one_on_one.schedule.start_time
      form.value.end_time = one_on_one.schedule.end_time
      form.value.is_recurring = one_on_one.schedule.is_recurring
      form.value.frequency = one_on_one.schedule.frequency
      form.value.frequency_number = one_on_one.schedule.frequency_number
      form.value.frequency_on = one_on_one.schedule.frequency_on
      form.value.frequency_days = one_on_one.schedule.frequency_days

      if (one_on_one.macros) {
        form.value.macros.agenda = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.agenda)['is_enabled']
        form.value.macros.checkin = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.checkin)['is_enabled']
        form.value.macros.scoreboards = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.scoreboards)['is_enabled']
        form.value.macros.clear_a_path = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.clear_a_path)['is_enabled']
        form.value.macros.frameworks = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.frameworks)['is_enabled']
        form.value.macros.top_priorities = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.top_priorities)['is_enabled']
        form.value.macros.coaching = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.coaching)['is_enabled']
        form.value.macros.room_history = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.room_history)['is_enabled']
        form.value.macros.notes = one_on_one.macros.find((macro: { name: string }) => macro.name === MacroName.notes)['is_enabled']
      }
    })
    .catch((error: any) => {
      console.error('error fetching 1:1', error)
    })
}

function handleSubmit() {
  oneOnOneStore()
    .patch(
      Number(route.params.one_on_one_id),
      form.value
    )
    .then(result => {
      console.log(result)
    })
    .catch(error => console.error('error in updating one on one', error))
}

function handleDelete() {
  Swal.fire({
    title: `You are about to delete ${form.value.name}.`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      oneOnOneStore()
        .delete(Number(route.params.one_on_one_id))
        .then(() => {
          router.push({ name: 'one-on-ones' })
        })
      Swal.close()
    }
  })
}

onMounted(() => fetchOneOnOne())
</script>
