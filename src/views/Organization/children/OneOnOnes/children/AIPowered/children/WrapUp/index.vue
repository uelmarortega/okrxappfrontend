<template>
  <div class="flex flex-col" v-if="session">
    <div class="flex items-center p-4 border-b dark:border-b-gray-600">
      <div class="text-lg mr-auto dark:text-white">Post-meeting Insights</div>

      <div class="flex items-center">
        <router-link :to="sessionRedirect"
          class="whitespace-nowrap border px-3 py-2 rounded-lg text-primary bg-white ml-2 font-medium dark:border-primary dark:bg-primary dark:text-white">
          <Fa class="mr-2" :icon="['fal', 'arrow-left']" v-if="buttonText == 'Back'" />
          {{ buttonText }} to Session Room
          <Fa class="ml-2" :icon="['fal', 'arrow-right']" v-if="buttonText == 'Go'" />
        </router-link>
        <router-link :to="{ name: 'one_on_one.overview', ...(route.query.trashed ? { query: { trashed: route.query.trashed } } : {}) }" v-tippy="'View 1:1 Overview'"
          class="whitespace-nowrap px-3 py-2 rounded-md text-white bg-blue-600 ml-2 font-medium hover:bg-blue-700">
          <Fa :icon="['fal', 'table-list']" />
        </router-link>
      </div>
    </div>

    <div class="gap-4 grid grid-cols-12 flex-1">
      <div class="w-full h-full flex flex-col col-span-6 border-r dark:border-r-gray-600">
        <!-- added changes to display this section only if insight status is completed -->
        <div class="mt-4 pl-4">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div class="nav-item px-3 py-2 cursor-pointer" :class="view == 'recap' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'
              " @click="view = 'recap'">
              Meeting Recap
            </div>
            <div class="nav-item px-3 py-2 cursor-pointer" :class="view == 'scoreboard'
              ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white'
              : 'text-gray-500 dark:text-black-400'
              " @click="view = 'scoreboard'">
              Scoreboard
            </div>
          </div>
        </div>

        <div class="flex-1 relative">
          <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
            <Okrxs :one-on-one="oneOnOne" v-if="view == 'scoreboard'" />
            <SessionRecap :one-on-one="oneOnOne" v-else-if="view == 'recap'" />
          </PerfectScrollbar>
        </div>
      </div>

      <!-- ai insights -->
      <div class="w-full h-full col-span-6 relative">
        <!-- purposely put outside the scrollbar to eliminate scroll when exporting
        in absolute centered -->
        <div v-if="oneOnOneStore().isExportPdfDownloaded" class="spinner-overlay flex flex-col items-center">
          <Spinner color="purple" size="10" />
          <div class="flex mt-2">
            <h2 class="text-lg font-medium ml-2 dark:text-white">Exporting...</h2>
          </div>
        </div>

        <!-- Template selection available for leader only -->
        <TemplateSelection v-if="isLeaderRole && session.post_meeting_template == null" :one-on-one="oneOnOne"
          :session="session" />

        <PerfectScrollbar v-else-if="postMeetingStatus == 'completed'" ref="scrollable" class="!absolute h-full w-full">
          <div class="p-4 flex flex-col h-full">
            <div>
              <div class="flex items-center text-md mb-2">
                <div class="flex items-center mr-auto dark:text-white">
                  <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3 dark:text-white" />
                  <span class="line-clamp-1" v-tippy="`Post-Meeting Insights for ${userMember?.profile?.full_name} -
                  ${userMember?.profile?.role}`">Post-Meeting Insights for {{ userMember?.profile?.full_name }} -
                    {{ userMember?.profile?.role }}</span>

                  <div class="flex mx-3 space-x-1">
                    <UserAvatar v-if="userLeader" :id="userLeader?.user_id"
                      class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="userLeader" v-tippy="{
                        content: `<span class='capitalize text-sm'>${userLeader?.profile?.full_name
                          } </br>(${userLeader?.profile?.role ? userLeader?.profile.role : 'Unassigned'
                          }) </span>`,
                        placement: 'top'
                      }" />
                    <UserAvatar v-if="userMember" :id="userMember?.user_id"
                      class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="userMember" v-tippy="{
                        content: `<span class='capitalize text-sm'>${userMember?.profile?.full_name
                          } </br>(${userMember?.profile?.role ? userMember?.profile.role : 'Unassigned'
                          }) </span>`,
                        placement: 'top'
                      }" />
                  </div>
                </div>

                <!-- we'll add download button here -->
                <Button size="sm" color="light" class="rounded-md !text-gray-700 dark:!text-white dark:!bg-black-600 dark:focus:ring-0"
                  v-tippy="'Download AI generated summary'" @click="download">
                  <div class="flex items-center">
                    <Fa :icon="['fal', 'download']" class="mr-1"></Fa> Download
                  </div>
                </Button>
              </div>

              <div class="flex items-center space-x-2">
                <!-- we use session date here not the 1:1 current date -->
                <span class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded"
                  v-if="oneOnOne?.schedule">
                  {{
                    useDateFormatter().formatDate(session?.session_date, 'EEEE, dd MMM yyyy') +
                    ` | ${timeSlot}`
                  }}
                </span>

                <!-- for leaders view only -->
                <span class="font-semibold text-base p-1 px-2 rounded"
                  v-if="authOneOnOneUser?.role == OneOnOneUserRole.Leader"
                  :class="session.post_meeting_template == SessionPostMeetingTemplate.Urgent ? 'text-danger bg-red-100' : 'text-warning bg-yellow-100'">
                  {{ session.post_meeting_template == SessionPostMeetingTemplate.Urgent ? 'Urgent Report' :
                    'Standard/Regular Report' }}
                </span>
              </div>

              <div class="mt-4" v-if="isAiCoachingEnabled">
                <div class="line-nav flex border-b dark:border-b-gray-600">
                  <div class="nav-item px-3 py-2 cursor-pointer" :class="insightsView == 'insights' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500 dark:text-black-400'
                    " @click="insightsView = 'insights'">
                    Insights
                  </div>
                  <div class="nav-item px-3 py-2 cursor-pointer" :class="insightsView == 'talk-with-ai'
                    ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white'
                    : 'text-gray-500 dark:text-black-400'
                    " @click="insightsView = 'talk-with-ai'">
                    Talk with AI
                  </div>
                </div>
              </div>
            </div>

            <div id="exportPdf" class="flex-1">
              <div class="export-name text-center mb-5" style="display: none">
                <h2 class="text-md capitalize font-medium">
                  {{
                    oneOnOne?.name +
                    ' (' +
                    useDateFormatter().formatDate(oneOnOneStore().currentDate, 'LLL do, yyyy') +
                    ')'
                  }}
                  | Post-Meeting Insights
                </h2>
                <div>Member: {{ userMember?.profile?.full_name }}</div>
                <div>Leader: {{ userLeader?.profile?.full_name }}</div>
              </div>
              <!-- generated insights -->
              <Generated v-if="insightsView == 'insights'" :one-on-one="oneOnOne" :session="session" />
              <ConversationalAi v-else-if="insightsView == 'talk-with-ai'" :oneOnOne="oneOnOne" :session="session" />
            </div>
          </div>
        </PerfectScrollbar>
        <div v-else-if="postMeetingStatus == 'failed'" class="absolute-center">
          <div class="flex flex-col items-center gap-3">
            <div>
              <Fa class="text-danger" size="4x" :icon="['fal', 'user-robot-xmarks']" />
            </div>
            <div class="text-center">
              <h2 class="text-lg font-medium">
                Something went wrong while generating AI insights...
              </h2>

              <button :disabled="isRequestingToGenerate" @click="generateAIInsights"
                class="text-primary border border-primary rounded px-3 mt-3 dark:border-white">
                <Spinner color="purple" class="my-1" v-if="isRequestingToGenerate" />
                <span v-else>Try Again</span>
              </button>
            </div>
          </div>
        </div>
        <div v-else class="absolute-center">
          <div class="flex flex-col items-center gap-3">
            <div>
              <LottieAnimation path="/json/ai_powered/ai-icon.json" :customClass="'!w-[2rem] animate-pulse'"
                :loop="true" :autoplay="true" />
            </div>
            <div>
              <h2 class="text-lg font-medium animate-pulse dark:text-white">Generating AI Insights...</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue'
import { format } from 'date-fns'
import { useRouter, useRoute } from 'vue-router'
import { Spinner, Button } from 'flowbite-vue'
// @ts-ignore
import html2pdf from 'html2pdf.js'
import Cookies from 'js-cookie'

// enums
import Model from '@/enum/modules/Model'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { SessionAttendance } from '@/types/Session/SessionAttendance'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common libs
import GetZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// utils
import usePermission from '@/composables/usePermission'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Okrxs from '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'

// relative components
import SessionRecap from './components/SessionRecap/index.vue'
import Generated from './components/Generated/index.vue'
import TemplateSelection from './components/TemplateSelection/index.vue'
import SessionPostMeetingTemplate from '@/enum/modules/session/SessionPostMeetingTemplate'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import ConversationalAi from './components/ConversationalAi/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const route = useRoute()
const router = useRouter()

// refs
const view = ref('recap')
const insightsView = ref<'insights' | 'talk-with-ai'>('insights')
const busy = ref(false)
const isRequestingToGenerate = ref(false)
const buttonText = ref('')

// computed
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const sessionAttendance = computed(() => sessionAttendanceStore().entries.filter((entry: SessionAttendance) => entry.session_id === props.session.session_id))

const isAiCoachingEnabled = computed(() => {
  const earlyAccessUsers = (import.meta.env.VITE_EARLY_ACCESS_USERS || 'uelmar.ortega@go.team').split(',')
  return (authOneOnOneUser.value?.role == OneOnOneUserRole.Leader || authOneOnOneUser.value?.role == OneOnOneUserRole.Member) && earlyAccessUsers.includes(authStore().user?.email)
})
const member = computed(() => sessionAttendance.value?.find((entry: SessionAttendance) => entry.role === 'member'))
const leader = computed(() => sessionAttendance.value?.find((entry: SessionAttendance) => entry.role === 'leader'))
const authOneOnOneUser = computed(
  () =>
    oneOnOneUsers.value?.find(
      (i) => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.user_id === authStore().user_id
    )
)
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)
const userLeader = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === leader.value?.user_id)
)
const postMeetingStatus = computed(() => {
  var post_meeting_status: any

  try {
    post_meeting_status = JSON.parse(props.session.pmi_status || '{}')
  } catch (err) {
    // 
  }

  if (authOneOnOneUser.value?.role == OneOnOneUserRole.Leader && props.session.post_meeting_template == SessionPostMeetingTemplate.Urgent) {
    return post_meeting_status?.urgent_report
  }

  return post_meeting_status?.standard_report || props.session.pmi_status
})

const authUser = authOneOnOneUser.value
const isMemberRole = authUser?.role === OneOnOneUserRole.Member
const isLeaderRole = authUser?.role === OneOnOneUserRole.Leader

const timeSlot = computed(() => {
  var startTime = GetZonedTimeToUtc(props.oneOnOne?.schedule, props.oneOnOne?.schedule?.start_time)
  return format(startTime, 'h:mm a')
})

function generateAIInsights() {
  isRequestingToGenerate.value = true
  aiInsightStore()
    .generateAiInsights(props.session?.session_id as number, 'session', true)
    .then(() => {
      // refresh session data
      sessionStore()
        .find(props.session?.session_id as number)
        .then(() => {
          isRequestingToGenerate.value = true
        })
    })
}

async function checkSession() {
  try {
    // If session exists but pmi_status is null, redirect to insights
    if (props.session && props.session.status != SessionStatus.Completed) {
      if (isLeaderRole || isMemberRole || usePermission().isAdmin()) {
        router.push({ name: 'one_on_one.ai_powered.insights' })
      }
    }

    // If session is completed, redirect to wrap-up
    if (props.session && props.session.pmi_status === 'completed') {
      router.push({
        name: 'one_on_one.ai_powered.wrap_up',
        params: { one_on_one_id: props.session.sessionable_id },
        query: { session_date: props.session.session_date }
      })
    }
  } catch (error) {
    console.error('Failed to check session:', error)
  }
}

const sessionRedirect = computed(() => {
  return {
    name: 'one_on_one',
    params: { one_on_one_id: props.session.sessionable_id },
    query: { session_date: props.session.session_date, ...(route.query.trashed && { trashed: route.query.trashed }) }
  }
})

function download() {
  // @ts-ignore
  oneOnOneStore().isExportPdfDownloaded = true
}

function handleDownload() {
  busy.value = true

  const element = document.getElementById('exportPdf')
  const filename = `AI_Post_Meeting_Summary_${props.session?.session_date}.pdf`

  const options = {
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, allowTaint: true },
    jsPDF: { unit: 'pt', format: 'legal', orientation: 'portrait' },
    pagebreak: { after: '.macro' },
    margin: 20
  }

  const buttonElements = element?.querySelectorAll('button')
  buttonElements?.forEach((button) => (button.style.visibility = 'hidden'))
  element?.classList.add('print')
  html2pdf()
    .from(element)
    .set(options)
    .save()
    .then(() => {
      setTimeout(() => {
        busy.value = false
        oneOnOneStore().isExportPdfDownloaded = false

        buttonElements?.forEach((button) => (button.style.visibility = 'visible'))
        element?.classList.remove('print')
      }, 500)
    })
}


onMounted(async () => {
  // Initialize session listening
  sessionStore().listen(props.oneOnOne.one_on_one_id, Model.OneOnOne)

  // Get Cookies where route came from
  const wrapUpFrom = Cookies.get('wrap_up_from')
  buttonText.value = !wrapUpFrom || wrapUpFrom === 'overview' ? 'Go' : 'Back'

  if (props.session || route.query.session_date) {
    await checkSession()
  } else {
    // If no session exists, redirect based on user role
    if (isMemberRole) {
      router.push({ name: 'one_on_one.ai_powered.check_in' })
    } else {
      router.push({ name: 'one_on_one.ai_powered.insights' })
    }
  }
})

watch(
  () => oneOnOneStore().isExportPdfDownloaded,
  (val) => {
    if (val) {
      handleDownload()
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
// for pdf export custom classes
.print {
  .export-name {
    display: block !important;
  }
}

.spinner-overlay {
  position: fixed;
  top: 8rem;
  right: 0;
  width: 50%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  background-color: rgba(255, 255, 255, 0.878);
}

.dark .spinner-overlay {
  background-color: #374151 !important;
  opacity: 0.9 !important;
}
</style>
