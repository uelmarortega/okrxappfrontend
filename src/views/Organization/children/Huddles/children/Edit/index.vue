<template>
  <div v-if="isLoaded && huddle" v-permission="useHuddle().checkIfAuthCanEdit(huddle)" possiblyRenderUnableToAccessPage>
    <Update :menus="menuItems" :module-name="moduleName" :module-list="moduleList" :title="title" :form="form"
      :huddle="huddle" @submit="handleSubmit" @delete="handleDelete" />
  </div>
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onBeforeMount, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Swal from 'sweetalert2'

//store
import { huddleStore } from '@/stores/huddle/huddle'
import { scheduleIntegrationStore } from '@/stores/schedule/schedule_integration'

//composables
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'

// common components
import Update from '@/components/atomic-design/molecules/Update/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

//types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import useHuddle from '@/composables/utils/Huddle/useHuddle'

const menuItems = ref<{ name: String; link: String; fields: Array<string> }[]>([
  {
    name: 'General',
    link: 'huddles.edit.general',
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
    link: 'huddles.edit.members',
    fields: ['members']
  },
  {
    name: 'Schedule',
    link: 'huddles.edit.schedule',
    fields: [
      'start_date',
      'frequency',
      'frequency_number',
      'frequency_days',
      'start_time',
      'end_time',
      'enable_reminder',
      'remind_minutes',
      'default_duration_per_member',
      'notify_users'
    ]
  },
  {
    name: 'Team Purpose',
    link: 'huddles.edit.purpose',
    fields: ['team_purpose']
  },
  {
    name: 'Misc',
    link: 'huddles.edit.misc',
    fields: ['rotation_enabled', 'rotation_frequency', 'rotation_type']
  }
])

const router = useRouter()
const route = useRoute()
const moduleList = ref('huddles.list')
const moduleName = ref('Huddle')
const title = ref()

// state
const isLoaded = ref(false)
const form: any = ref(
  new Form({
    //details
    name: null,
    team_name: null,
    team_purpose: null,

    department: null,
    department_id: null,

    coach: null,
    coach_id: null,

    client: null,
    client_id: null,

    client_data_sharing: 'only-client-facing-team-member',
    task_priority_format: '1-3-5-model',
    default_report_minutes_per_member: 2,
    is_recording_default_enabled: null,
    rotation_enabled: false,
    rotation_type: 'loop',
    rotation_frequency: 'adhoc',
    participants: [],

    // schedule fields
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
    frequency_days: [
      { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
      { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
      { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
      { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
      { alias: 'F', name: 'Friday', day_of_week: 'day-6' }
    ],
    task_frequency: 'daily',
    check_in_format: 'word_barometer'
  })
)

// computed
const huddle = computed(() => huddleStore().entries.find(i => i.huddle_id === Number(route.params.huddle_id)))

function fetchHuddle() {
  isLoaded.value = false
  huddleStore()
    .find(route.params.huddle_id.toString(), {
      eager_loads: [
        'huddleClient.organization',
        'huddleUsers.user.profile',
        'huddleUsers.user.positions',
        'department',
        'coach.profile',
        'schedule.scheduleIntegration'
      ]
    })
    .then((huddle: any) => {
      isLoaded.value = true

      title.value = `Huddle: ${huddle.name}`
      form.value.name = huddle.name
      form.value.team_name = huddle.team_name
      form.value.team_purpose = huddle.team_purpose
      form.value.default_report_minutes_per_member = huddle.default_report_minutes_per_member
      form.value.is_recording_default_enabled = huddle.is_recording_default_enabled
      form.value.start_automatically = huddle.start_automatically
      form.value.task_priority_format = huddle.task_priority_format
      form.value.rotation_enabled = huddle.rotation_enabled
      form.value.rotation_type = huddle.rotation_type
      form.value.rotation_frequency = huddle.rotation_frequency
      form.value.task_frequency = huddle.task_frequency
      form.value.check_in_format = huddle.check_in_format

      if (huddle.huddle_client) {
        form.value.update({
          client: huddle.huddle_client.client,
          client_id: huddle.huddle_client.organization_id,
          client_data_sharing: huddle.huddle_client.client_data_sharing
        })
      }

      if (huddle.huddle_users) {
        const participants = huddle.huddle_users
          .map((huddle_user: HuddleUser) => {
            return {
              ...huddle_user,
              ...huddle_user.user,
            }
          })

        form.value.update({
          participants: participants,
        })
      }

      if (huddle.coach) {
        form.value.update({
          coach: huddle.coach,
          coach_id: huddle.user_id
        })
      }

      if (huddle.department) {
        form.value.update({
          department: huddle.department,
          department_id: huddle.department_id
        })
      }

      if (huddle.schedule) {
        form.value.update({
          schedule_id: huddle.schedule.schedule_id,
          start_time: huddle.schedule.start_time,
          end_time: huddle.schedule.end_time,
          is_recurring: huddle.schedule.is_recurring,
          start_date: huddle.schedule.start_date,
          frequency: huddle.schedule.frequency,
          frequency_days: Array.isArray(huddle.schedule.frequency_days) ? huddle.schedule.frequency_days : JSON.parse(huddle.schedule.frequency_days),
          frequency_number: huddle.schedule.frequency_number,
          enable_reminder: huddle.schedule.enable_reminder,
          reminder_minutes: huddle.schedule.reminder_minutes
        })
      }
    })
    .catch((error: any) => {
      console.error('error', error)
    })
}

function handleSubmit() {
  huddleStore()
    .patch(
      Number(route.params.huddle_id),
      form.value
    )
    .then(() => {
      toast.success('Huddle Group successfully updated.', {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function handleDelete() {
  Swal.fire({
    title: `You are about to archive ${form.value.name}.`,
    text: 'This huddle will be archived and can be restored later.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      huddleStore()
        .delete(Number(route.params.huddle_id))
        .then(() => {
          scheduleIntegrationStore().clear()
          router.push({ name: 'huddles' })
        })
      Swal.close()
    }
  })
}

onBeforeMount(() => fetchHuddle())
</script>
