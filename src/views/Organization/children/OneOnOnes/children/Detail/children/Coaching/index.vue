<template>
  <div class="p-4">
    <div class="container pb-[100px]" v-if="oneOnOne">
      <div class="flex items-center mb-5">

        <div class="mr-auto">
          <div class="text-lg font-semibold dark:text-white">{{ coachingViewTitle }} </div>
          <div class="text-gray-500 mb-3 dark:text-black-400"> {{ coachingViewDescription }}</div>
        </div>

        <div class="flex" v-if="view == 'log-history'">
          <Select @update:model-value="handleSort" :options="sortFilter" size="sm" hasAppended />
          <div class="input-group-append">
            <Button color="light" class="mr-3 rounded-none rounded-r-md py-[0.5rem] dark:!bg-black-600 dark:focus:ring-0"
            @click="switchOrder" size="xs">{{
              query.order_direction
            }}</Button>
          </div>
        </div>
        <Button color="light" size="sm" class="rounded-md py-[0.5rem] dark:!text-white dark:!bg-black-600 dark:focus:ring-0" @click="handleViewHistory"
          v-if="view == 'log-creation'">
          <div class="flex items-center">
            <Fa :icon="['fal', 'clock-rotate-left']" class="mr-1" /> View History
          </div>
        </Button>
        <Button variant="primary" size="sm" class="rounded-md py-[0.5rem]" @click="handleViewLogCreation" v-else>
          <div class="flex items-center">
            <span v-if="!coachingLog">
              <Fa :icon="['fal', 'plus']" class="mr-1" /> Create New
            </span>
            <span v-else>
              <Fa :icon="['fal', 'edit']" class="mr-1" /> View/Edit
            </span>
          </div>
        </Button>

      </div>

      <div v-if="view == 'log-creation'">
        <div class="mb-3">
          <div class="content">
            <div class="flex flex-wrap">
              <div class="mb-3 w-full md:w-1/2 pr-2">
                <LogNo :oneOnOne="oneOnOne" :session="session" :currentDate="currentDate" />
              </div>
              <div class="mb-3 w-full md:w-1/2 pl-2">
                <Period :oneOnOne="oneOnOne" :form="form" :session="session" @store-session="handleStoreSession"
                  @update-session="handleUpdateSession" :isAcknowledged="isAcknowledged" />
              </div>
            </div>
          </div>
        </div>

        <div class="mb-3">
          <div class="content">
            <div class="flex flex-wrap">
              <div class="mb-3 w-full md:w-1/2 pr-2">
                <Purpose :form="form" :oneOnOne="oneOnOne" :session="session" @store-session="handleStoreSession"
                  @update-session="handleUpdateSession" :isAcknowledged="isAcknowledged" />
              </div>
              <div class="mb-3 w-full md:w-1/2 pl-2">
                <ActionItem :form="form" :oneOnOne="oneOnOne" :session="session" @store-session="handleStoreSession"
                  @update-session="handleUpdateSession" :isAcknowledged="isAcknowledged" />
              </div>
            </div>
          </div>
        </div>

        <div class="mb-3" v-if="form.purpose == 'performance_improvement_plan'">
          <div class="content">
            <div class="flex flex-wrap">
              <div class="mb-3 w-full md:w-1/2 pr-2">
                <div class="space-y-2">

                  <label for="employee_movement_form_number"
                    class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
                    Employee Movement Form Number
                  </label>


                  <FormInput class="grow" inputClass="text-sm" :form="form" field="employee_movement_form_number"
                    ref="employee_movement_form_number" @change="submitForm" :disabled="isAcknowledged" />

                  <div class="text-sm text-danger !mt-1">
                    {{ employeeMovementErrorMessage }}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>


        <div class="mb-3">
          <div class="space-y-2">
            <label for="topics_discussed" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Topics Discussed
            </label>

            <FormTextarea :form="form" id="topics_discussed" field="topics_discussed"
              placeholder="What is our agenda/concern/issue/challenges" @change="submit" resize
              :disabled="isAcknowledged || oneOnOne.deleted_at" />
          </div>
        </div>

        <div class="mb-3">
          <div class="space-y-2">

            <label for="desired_results" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Desired Results
            </label>

            <FormTextarea :form="form" id="desired_results" field="desired_results"
              placeholder="What do we expect from this session?" @change="submit" resize :disabled="isAcknowledged || oneOnOne.deleted_at" />
          </div>
        </div>

        <div class="mb-3">
          <div class="space-y-2">

            <label for="team_member_response" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Team Member's Response
            </label>

            <FormTextarea :form="form" id="team_member_response" field="team_member_response"
              placeholder="What are the expectations set by the team member? What is his/her perspective?"
              @change="submit" resize :disabled="isAcknowledged || oneOnOne.deleted_at" />
          </div>
        </div>

        <div class="mb-7">
          <div class="space-y-2">

            <label for="coach_feedback" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Coach's Feedback
            </label>

            <FormTextarea :form="form" id="coach_feedback" field="coach_feedback"
              placeholder="Comments or feedback from the coach" @change="submit" resize :disabled="isAcknowledged || oneOnOne.deleted_at" />
          </div>
        </div>

        <!-- NEXT SESSION -->
        <NextSession :form="form" :oneOnOne="oneOnOne" :session="session" class="mb-7"
          @store-session="handleStoreSession" @update-session="handleUpdateSession" :isAcknowledged="isAcknowledged" />

        <Agenda :form="form" :oneOnOne="oneOnOne" :session="session" :coachingLog="coachingLog" class="mb-7"
          v-if="form.set_next_schedule" @store-session="handleStoreSession" @update-session="handleUpdateSession"
          :isAcknowledged="isAcknowledged" />

        <!-- ACKNOWLEDGEMENT -->
        <Acknowledgement :form="form" :oneOnOne="oneOnOne" :coachingLog="coachingLog" :session="session" class="mb-7"
          @update-session="handleUpdateSession" />


        <!-- SUMMARIES AND ACTIONS -->
        <div class="text-center border-t pt-3 dark:border-t-gray-600" v-if="coachingLog">
          <ViewSummary ref="viewSummary" :coachingLog="coachingLog" :oneOnOne="oneOnOne" @download="handleDownload"
            :busy="busy" :oneOnOneUsers="oneOnOneUsers" />
          <Button color="light" size="sm" class="mr-2 dark:!text-white dark:!bg-black-600 dark:focus:ring-0" @click="handleViewSummary">
            <Fa :icon="['fal', 'file-alt']" class="mr-1" /> View Summary
          </Button>



          <div class="inline-block mr-2" v-tooltip.hover
            :title="!isAcknowledged ? 'Coaching log needs to be acknowledged by the leader and member before you can send an email.' : ''">
            <SendToEmail :coachingLog="coachingLog" @send-form="handleSendForm" />
          </div>

          <div class="inline-block mr-2" v-tooltip.hover
            :title="!isAcknowledged ? 'Coaching log needs to be acknowledged by the leader and member before you can download the pdf file.' : ''">
            <Button color="light" size="sm" class="mr-2 dark:!text-white dark:!bg-black-600 dark:focus:ring-0" :disabled="!isAcknowledged" @click="handleDownload">
              <Spinner color="purple" v-if="busy" class="mr-1 inline-block" />
              <Fa :icon="['fal', 'file-pdf']" class="mr-1" v-else />
              Download to PDF
            </Button>
          </div>
        </div>

      </div>

      <div v-else>
        <History :oneOnOne="oneOnOne" :session="session" :query="query" />
      </div>


    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>

    <div class="fixed" style="opacity: 0;">
      <SummaryCoaching ref="summaries" v-if="coachingLog" :coachingLog="coachingLog" :oneOnOne="oneOnOne"
        :oneOnOneUsers="oneOnOneUsers" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, nextTick, watch } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
// @ts-ignore
import html2pdf from "html2pdf.js";
import { format } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { Session } from '@/types/Session/Session'


// stores
import { sessionStore } from '@/stores/session/session'
import { coachingLogStore } from '@/stores/macro/coaching_log'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { authStore } from '@/stores/auth'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { userStore } from '@/stores/user'

// lib
import Form from '@/lib/Form'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import LogNo from './components/LogNo.vue'
import Period from './components/Period.vue'
import Purpose from './components/Purpose.vue'
import ActionItem from './components/ActionItem.vue'
import NextSession from './components/NextSession.vue'
import Acknowledgement from './components/Acknowledgement/index.vue'
import Agenda from './components/Agenda/index.vue'
import SendToEmail from './components/SendMailButton.vue'
import ViewSummary from './components/ViewSummary/index.vue'
import SummaryCoaching from './components/ViewSummary/components/summary.vue'
import History from './components/History.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  currentDate: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
})

const busy = ref(false)
const viewSummary: any = ref(null)
const summaries: any = ref(null)
const view = ref('log-creation')

// Destructure props in a reactive way using `computed`
const oneOnOneId = computed(() => props.oneOnOne?.one_on_one_id);

const sortFilter = computed(() => [
  { label: 'Sort By Field', value: null },
  { label: 'Log No', value: 'log_no' },
  { label: 'Purpose', value: 'purpose' },
  { label: 'Coaching Date', value: 'coaching_date' },
])


// computed
const isAcknowledged = computed(() => coachingLog?.value?.leader_acknowledged && coachingLog?.value?.member_acknowledged)

const coachingLog = computed(() =>
  coachingLogStore().entries.find((i: any) => i.session_id == props.session?.session_id) || props.session?.coaching_log
)

const coachingViewTitle = computed(() => view.value == 'log-creation' ? 'Coaching' : 'Coaching History')
const coachingViewDescription = computed(() => view.value == 'log-creation' ? 'Help your team member unlock their personal potential.' : 'Track your journey of personal growth with progress from past coaching sessions.')

const oneOnOneUsers = computed<OneOnOneUser[]>(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const isPerformanceImprovementPlan = computed(() => coachingLog?.value.purpose == 'performance_improvement_plan')
const leaderProfile = computed(() =>
  userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
  )?.profile)

const memberProfile = computed(() =>
  userStore().entries.find((i: any) => i.user_id == oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  )?.profile)

const form = ref(new Form({
  session_id: null,
  organization_id: null,
  topics_discussed: null,
  desired_results: null,
  team_member_response: null,
  coach_feedback: null,

  coaching_period_start_date: null,
  coaching_period_end_date: null,
  action_item: null,
  employee_movement_form_number: null,
  set_next_schedule: null,
  next_schedule_date: null,
  next_schedule_time: null,
  next_agenda_json: [],
  purpose: null,

  leader_id: null,
  member_id: null,
  leader_acknowledged: null,
  member_acknowledged: null,
}))

const query = ref({
  one_on_one_id: oneOnOneId.value,
  order_by: null,
  order_direction: 'DESC',
  eager_loads: [
    'session',
  ]
})

const sessionForm: any = ref(
  new Form({
    sessionable_id: null,
    session_date: null,
    sessionable_type: 'one_on_one'
  })
)
const employeeMovementErrorMessage = ref()

function validateMovementNumber() {
  // Regular expression to match only numbers
  try {
    const numberRegex = /^[0-9]+$/;
    if (!numberRegex.test(form.value.employee_movement_form_number)) {
      employeeMovementErrorMessage.value = 'Please enter numbers only.';
    } else {
      employeeMovementErrorMessage.value = null;
      return true
    }
  } catch (err) {
    employeeMovementErrorMessage.value = null
  }
}
function handleViewSummary() {
  if (isPerformanceImprovementPlan.value && coachingLog?.value.employee_movement_form_number == null) {
    toast.error('Employee Movement Form field is empty', {
      position: 'top-right',
    })
  } else {
    viewSummary.value.show()
  }
}
function handleSendForm() {
  nextTick(() => {
    toast.error('Employee Movement Form field is empty', {
      position: 'top-right',
    })
  })
}
function handleDownload() {
  busy.value = true
  if (isPerformanceImprovementPlan.value && coachingLog?.value.employee_movement_form_number == null) {
    nextTick(() => {
      toast.error('Employee Movement Form field is empty', {
        position: 'top-right',
      })
    })
  } else {
    const element = summaries.value.$el;
    const filename = `coaching_log_${leaderProfile?.value?.last_name}_&_${memberProfile?.value?.last_name}_${props.session?.session_date}.pdf`

    // Store original classes
    const originalClasses = new Map<HTMLElement, string>();
    // @ts-ignore
    const darkModeElements = element.querySelectorAll<HTMLElement>('[class*="dark:"]');
    darkModeElements.forEach((el: HTMLElement) => {
      originalClasses.set(el, el.className);
      // Remove dark mode classes
      el.className = el.className.replace(/dark:[^\s]+/g, '');
    });

    const options = {
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'pt', format: 'letter', orientation: 'portrait' },
      margin: 10,
    };

    html2pdf().from(element).set(options).save().then(() => {
      // Restore original classes
      darkModeElements.forEach((el: HTMLElement) => {
        el.className = originalClasses.get(el) || '';
      });
      setTimeout(() => {
        busy.value = false
      }, 500)
    });
  }
}

async function handleStoreSession() {

  form.value.organization_id = authStore().currentOrganization?.organization_id
  form.value.leader_id = oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
  form.value.member_id = oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  if (form.value.set_next_schedule) {
    form.value.next_schedule_time = '00:00'
  }

  if (!props.session) {

    sessionForm.value.session_date = format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
    sessionForm.value.sessionable_id = props.oneOnOne.one_on_one_id

    await sessionStore().post(sessionForm.value).then((res: any) => {
      //assigning new session_id from generatedId
      form.value.session_id = res.session_id
    })
    // @ts-ignore
    coachingLogStore().post(form.value)
  } else {
    form.value.session_id = props.session?.session_id
    // @ts-ignore
    coachingLogStore().post(form.value)
  }
}

function handleUpdateSession() {
  if (coachingLog.value) {
    form.value.session_id = props.session?.session_id
    form.value.busy = true

    coachingLogStore().patch(Number(coachingLog.value?.coaching_log_id), new Form({ ...form.value }))
      .then(() => {
        form.value.busy = false
      })
  } else {
    handleStoreSession()
  }
}

function submitForm() {
  if (form.value.purpose === 'performance_improvement_plan') {
    if (validateMovementNumber()) {
      submit();
    } else {
      return;
    }
  } else {
    submit();
  }
}


function submit() {
  if (!props.session) {
    handleStoreSession()
    console.log("handle_store")
  } else {
    handleUpdateSession()
    console.log("handle_update")
  }
}

function handleViewHistory() {
  view.value = 'log-history'
}

function handleViewLogCreation() {
  view.value = 'log-creation'
}

function handleSort(sort: any) {
  if (sort != 'log_no') {
    query.value.order_by = sort;
  } else {
    // @ts-ignore
    delete query.value?.order_by;
  }
}
function switchOrder() {
  query.value.order_direction = query.value.order_direction == 'ASC' ? 'DESC' : 'ASC'
}

onMounted(() => {
  coachingLogStore().listen(oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id || 0)
  console.log('coachingLog', coachingLog.value)
  // Autopopulate form with existing data, if available
  if (props.session && coachingLog.value) {
    form.value.fill(coachingLog.value)
  } else {
    form.value.leader_id = oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
    form.value.member_id = oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
  }

})

watch(
  () => coachingLog.value,
  () => {
    if (props.session && coachingLog.value) {
      form.value.fill(coachingLog.value)
    } else {
      form.value.leader_id = oneOnOneUsers.value.find((i: any) => i.role == 'leader')?.user_id
      form.value.member_id = oneOnOneUsers.value.find((i: any) => i.role == 'member')?.user_id
    }
  },
  { deep: true }
)

</script>