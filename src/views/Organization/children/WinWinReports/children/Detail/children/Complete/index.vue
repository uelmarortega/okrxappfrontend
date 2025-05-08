<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600"
    v-if="isLoaded && (!isAcknowledged || !isCurrentUserLeader)">
    <UnableToAccessPage :title="'Access Restricted'"
      :description="'You might not have access to this page, or the leader and member should acknowledge before scheduling.'" />
  </div>
  <div class="absolute w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" v-else>
    <div class="border-b p-3 dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">{{
      shouldScheduleNextWinWin ? 'Schedule Next WIN:WIN Review' : 'Complete WIN:WIN Review'
    }}
      </div>
    </div>
    <div v-if="shouldScheduleNextWinWin && isLoaded" class="grow flex flex-col">
      <div class="relative grow flex">
        <div class="border-r flex flex-col justify-between p-4 relative w-[260px] dark:border-r-gray-600">
          <div class="listed-links">
            <RouterLink v-for="(menu, index) in menuItems" :key="index" v-slot="{ href, isActive, navigate }"
              :to="{ name: menu.link }">
              <a :href="href" @click="navigate" :class="{ 'link-active': isActive }" class="rounded link-item flex dark:text-black-400">
                <div class="flex items-center justify-between">
                  <div>
                    {{ menu.name }}
                  </div>
                  <div :id="`form_errors_${menu.name.toLowerCase()}`"
                    class="flex items-center justify-center rounded-full bg-red-500 text-white text-sm px-2 py-0.5"
                    v-if="form.errors.hasAny(...menu.fields)">
                    <div>
                      {{ form.errors.only(...menu.fields).length }}
                    </div>
                    <Tooltip ref="tooltip" placement="top" :triggerElId="`form_errors_${menu.name.toLowerCase()}`"
                      size="xl" class="">
                      <span class="text-white">Invalid Fields</span>
                      <ul class="text-red-500 mt-3 list-disc px-2">
                        <li v-for="(error, index) in form.errors.only(...menu.fields)" :key="index">
                          <p>{{ error }}</p>
                        </li>
                      </ul>
                    </Tooltip>
                  </div>
                </div>
                <!-- add an error catch here  -->
              </a>
            </RouterLink>
          </div>
        </div>
        <div class="flex-1 relative">
          <PerfectScrollbar class="!absolute w-full h-full p-3">
            <router-view class="p-6 grow" :form="form" />
          </PerfectScrollbar>
        </div>
      </div>
      <div class="border-t p-3 text-right dark:border-t-gray-600">
        <Button @click="$router.push({ name: 'win_win_report.huddle_statistics' })" class="!text-base !px-2 !py-1 !rounded mr-2 dark:!bg-black-600 dark:border-gray-600 dark:text-white" type="button"
          color="light">
          Cancel
        </Button>

        <Button type="button" outline class="!text-base !px-2 !py-1 !rounded dark:bg-primary dark:text-white" @click="submit" :disabled="form.busy">
          <spinner class="inline-block mr-2" v-if="form.busy" />
          Submit
        </Button>
      </div>
    </div>
    <div v-else-if="isLoaded" class="grow">
      <!-- User to choose whether or not to schedule the next WIN:WIN -->
      <div class="h-full flex flex-col">
        <div class="grow flex flex-col justify-center">
          <div>
            <div class="flex justify-center items-center">
              <div class="text-6xl text-gray-500 dark:text-black-400">
                <Fa :icon="['fal', 'calendar']" />
              </div>
              <div class="text-2xl text-gray-500 px-4 dark:text-black-400">
                <Fa :icon="['fal', 'arrow-right']" />
              </div>
              <div class="text-6xl text-primary dark:text-white">
                <Fa :icon="['fal', 'calendar']" />
              </div>
            </div>
            <div class="p-3 text-center">
              <div class="font-semibold text-lg dark:text-black-400">Schedule Next WIN:WIN Review</div>
              <div class="text-sm text-gray-500 dark:text-black-400">Would you like to schedule the next WIN:WIN Review?</div>
              <div class="flex justify-center mt-3">
                <Button class="mr-2" @click="shouldScheduleNextWinWin = true" type="button">
                  Yes
                </Button>
                <Button @click="completeWithoutNext" type="button" color="light" class="dark:!bg-black-600 dark:border-gray-600 dark:text-white">
                  No
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <LoaderPlaceholder />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed } from 'vue';
import { Button, Spinner } from 'flowbite-vue'
import { useRoute, useRouter } from 'vue-router';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { userStore } from '@/stores/user';
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback';
import { addQuarters, format, parseISO, startOfQuarter } from 'date-fns';
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { tsdFeedbackFormUserStore } from '@/stores/tsd_feedback/tsd_feedback_form_user';
import { acknowledgementStore } from '@/stores/acknowledgement/acknowledgement';
import { authStore } from '@/stores/auth'

// enums
import Model from '@/enum/modules/Model'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})

// state
const shouldScheduleNextWinWin = ref()
const form = ref(new Form({
  status: 'on-schedule',
  name: null,
  role: '',
  review_type: null,

  client: null,
  client_id: null,
  client_data_sharing: 'all-info',

  user: null,
  user_id: null,

  facilitator: null,
  facilitator_id: null,

  observers: [],
  observer_users: [],

  templates: [],
  tsd_feedback_id: null,

  employment_date: null,
  period_start_date: null,
  period_end_date: null,

  is_during_1on1: true,
  one_on_one_id: null,

  start_date: null,
  start_time: null,
  end_time: null,
  days_reminder: 14,

  add_client_poc: false,
  client_poc_is_existing_user: true,
  client_poc_user_id: null,
  client_poc_first_name: null,
  client_poc_last_name: null,
  client_poc_role: null,
  client_poc_email: null,

  tsd_feedback_forms: [],

  huddle_setting: {
    huddle_id: null,
    is_all_huddles_selected: true,
    scope: 'all-time',
    start_date: null,
    end_date: null
  },

  scoreboard_setting: {
    huddle_id: null,
    is_all_huddles_selected: true,
    scope: 'all-time',
    start_date: null,
    end_date: null,
    ownership: 'individual',
  },

  call_to_action_format: 'textarea',
  is_win_win_recurring: false,
  recurrences: [],
  recurrences_format: null, // specific_dates, 1-3-5
}))
const menuItems = ref([
  {
    name: 'General',
    link: 'win_win_report.complete.general',
    fields: [
      'status',
      'name',
      'review_type',
      'client_id',
      'role',
      'user_id',
      'facilitator_id',
      'employment_date',
      'period_start_date',
      'period_end_date'
    ]
  },
  {
    name: 'Schedule',
    link: 'win_win_report.complete.schedule',
    fields: ['start_date', 'start_time', 'end_time', 'one_on_one_id']
  },
  {
    name: 'Feedback Forms',
    link: 'win_win_report.complete.feedback_forms',
    fields: []
  },
  {
    name: 'Components',
    link: 'win_win_report.complete.components',
    fields: [
      'huddle_setting.huddle_id',
      'huddle_setting.is_all_huddles_selected',
      'huddle_setting.scope',
      'huddle_setting.start_date',
      'huddle_setting.end_date',
      'scoreboard_setting.huddle_id',
      'scoreboard_setting.is_all_huddles_selected',
      'scoreboard_setting.scope',
      'scoreboard_setting.start_date',
      'scoreboard_setting.end_date',
      'scoreboard_setting.ownership',
    ]
  }
])
const isLoaded = ref(false)
const router = useRouter()
const route = useRoute()
const isCurrentUserLeader = computed(() => authStore().user_id === props.winWinReport.facilitator_id)

// computed
const tsdFeedback = computed(() => {
  return tsdFeedbackStore().entries.find((i: any) => i.tsd_feedback_id === form.value.tsd_feedback_id)
})
const tsdFeedbackForms = computed(() => tsdFeedbackFormStore().entries.filter((i) => i.tsd_feedback_id === tsdFeedback.value?.tsd_feedback_id))

// restriction of redirect here
const acknowledged = computed(() => {
  return acknowledgementStore().entries.filter((i: any) =>
    i.acknowledgeable_id === props.winWinReport?.win_win_report_id &&
    i.acknowledgeable_type === Model.WinWinReport
  );
});

const isAcknowledged = computed(() => {
  if (!acknowledged.value) {
    return false;
  }
  // Find the acknowledgment entry for the member
  const memberAcknowledgment = acknowledged.value.find((entry: any) => entry.user_id === props.winWinReport?.user_id);
  const leaderAcknowledgment = acknowledged.value.find((entry: any) => entry.user_id === props.winWinReport?.facilitator_id);
  return (memberAcknowledgment?.acknowledged || false) && (leaderAcknowledgment?.acknowledged || false);
});


// functions
function fetch() {
  return winWinReportStore()
    .find(props.winWinReport.win_win_report_id, {
      eager_loads: [
        'user.profile',
        'user.employmentProfile',
        'facilitator.profile',
        'winWinReportClient',
        'videoRoom',
        'todaysSession',
        'latestSession',
        'tsdFeedback.tsdFeedbackForms.tsdFeedbackFormUsers.user.profile',
        'winWinReportClient.organization',
        'schedule',
      ],
    })
    .then(() => {
      isLoaded.value = true
    })
    .catch(() => {
      isLoaded.value = true
    })
}

function submit() {
  form.value.status = 'on-schedule'

  winWinReportStore()
    .post(form.value)
    .then((result: any) => {
      if (props.winWinReport.status !== 'completed') {
        completeWinWin()
      }

      router.push({
        name: 'win_win_report',
        params: { win_win_report_id: result.win_win_report_id }
      })
    })
    .catch(() => {
      toast.error('Failed to initiate Win:Win.', {
        position: 'top-right',
      })
      form.value.status = 'draft'
    })
}
function completeWithoutNext() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You are about to complete this WIN:WIN Review without scheduling the next one.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return completeWinWin()
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('WIN:WIN Review Completed', 'success')
      router.push({
        name: 'win_win_report.huddle_statistics'
      })
    }
  })
}

function completeWinWin() {
  winWinReportStore().patch(props.winWinReport.win_win_report_id, new Form({
    status: 'completed',
  }))
    .catch(() => {
      toast.error('Failed to complete Win:Win.', {
        position: 'top-right',
      })
    })
}

function fillForm() {
  form.value.update(props.winWinReport)
  form.value.name = null
  form.value.user = userStore().entries.find(i => i.user_id === props.winWinReport.user_id)
  form.value.client = props.winWinReport.win_win_report_client
  form.value.client_id = props.winWinReport.win_win_report_client?.organization_id
  form.value.parent_id = props.winWinReport.win_win_report_id

  if (props.winWinReport.schedule) {
    form.value.start_date = format(addQuarters(startOfQuarter(parseISO(props.winWinReport.schedule.start_date)), 2), 'yyyy-MM-dd')
    form.value.start_time = props.winWinReport.schedule.start_time
    form.value.end_time = props.winWinReport.schedule.end_time
  }

  if (tsdFeedbackForms.value.length > 0) {
    form.value.win_win_feedback_forms = tsdFeedbackForms.value.map((form) => {
      return tsdFeedbackFormUserStore().entries.filter(i => i.tsd_feedback_form_id === form.tsd_feedback_form_id).map(form_user => {
        return {
          is_auto_assign_facilitator: form.is_auto_assign_facilitator,
          is_auto_assign_member: form.is_auto_assign_member,
          is_enabled: form.is_enabled,
          assignee: form_user.user_id,
          user: userStore().entries.find(i => i.user_id === form_user.user_id)
        }
      })
    }).flat()
  }
}
function fetchTemplates() {
  return tsdFeedbackStore()
    .get({
      params: {
        status: 'published',
        is_template: 1,
        eager_loads: ['tsdFeedbackForms.form']
      }
    })
    .then((templates) => {
      form.value.templates = templates.data

      if (templates.data[0]) {
        form.value.tsd_feedback_id = templates.data[0]['tsd_feedback_id'].toString()

        templates.data[0].tsd_feedback_forms.map((feedback_form: any) => {
          if (feedback_form.is_auto_assign_facilitator || feedback_form.is_auto_assign_member) {
            let user

            if (feedback_form.is_auto_assign_facilitator) {
              user = userStore().entries.find((user: any) => user.user_id === props.winWinReport.facilitator_id)
            } else if (feedback_form.is_auto_assign_member) {
              user = userStore().entries.find((user: any) => user.user_id === props.winWinReport.user_id)
            }

            if (!user) {
              return
            }

            form.value.tsd_feedback_forms.push({
              tsd_feedback_form_id: feedback_form.tsd_feedback_form_id,
              assignee: [user.user_id],
              is_auto_assign_facilitator: feedback_form.is_auto_assign_facilitator,
              is_auto_assign_member: feedback_form.is_auto_assign_member,
              is_enabled: true,
              users: [{ user }],
              user
            })
          }
        })
      }
    })
    .catch((error) => {
      console.error('error fetching tsd templates', error)
    })
}

onMounted(async () => {
  await fetch()
  fillForm()
  await fetchTemplates()

  if (route.query.schedule_next) {
    shouldScheduleNextWinWin.value = true
  }
})
</script>