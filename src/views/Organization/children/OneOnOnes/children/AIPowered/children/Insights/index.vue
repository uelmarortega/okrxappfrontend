<template>
  <div class="flex flex-col" v-if="session">

    <!-- for leader view only -->
    <GeneratedModal ref="generatedModal" />

    <div class="flex items-center p-4 border-b dark:border-b-gray-600">
      <div class="text-lg mr-auto dark:text-white">Pre-meeting Insights</div>
      <div class="flex">

        <!-- @vue-ignore -->
        <SessionButton v-if="authOneOnOneUser && session.meta?.pre_meeting_insight_status == 'completed'"
          :session="session" :oneOnOneUser="authOneOnOneUser" :userMember="userMemberTyped" />
      </div>
    </div>

    <div class="gap-4 grid grid-cols-12 flex-1">
      <div class="w-full h-full flex flex-col" v-if="hasEnoughAiCredits || session.meta?.pre_meeting_insight_status"
        :class="session.meta?.pre_meeting_insight_status ? 'col-span-6 border-r dark:border-r-gray-600' : 'col-span-12'">


        <!-- added changes to display this section only if insight status is completed -->
        <div class="mt-4 pl-4" v-if="session.meta?.pre_meeting_insight_status">
          <div class="line-nav flex border-b dark:border-b-gray-600">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'check-in' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500'"
              @click="view = 'check-in'">Check-in</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'recap' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500'"
              @click="view = 'recap'">Previous Meeting Recap</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'scoreboard' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500'"
              @click="view = 'scoreboard'">Scoreboard</div>

            <!-- available for leader only -->
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'coaching-log' ? 'active text-primary border-b-2 border-primary dark:border-white dark:text-white' : 'text-gray-500'"
              @click="view = 'coaching-log'" v-if="member?.user_id != authStore().user_id">Coaching Log</div>
          </div>
        </div>

        <div class="flex-1 relative">
          <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
            <div v-if="view == 'check-in'">

              <CheckIn v-if="session.meta?.pre_meeting_insight_status" :one-on-one="oneOnOne" :session="session" />

              <!-- session started, but the team-member has not yet completed the check-in -->
              <div class="text-center absolute-center" v-else-if="member?.user_id != authStore().user_id">
                <div class="flex justify-center">
                  <LottieAnimation class="mb-10" path="/json/ai_powered/waiting-for-check-in-completion.json"
                    :loop="true" :autoplay="true" />
                </div>
                <div class="text-[30px] font-bold mb-3 dark:text-black-400">Waiting for Check-in Completion</div>
                <div class="text-md mb-5 dark:text-black-400">
                  The Team Member has not yet completed their Check-in. Please allow time for its completion.
                </div>
                <div>
                  <div class="flex items-center justify-center space-x-1">
                    <div class="animate-bounce bg-primary rounded-full h-2 w-2"></div>
                    <div class="animate-bounce bg-primary rounded-full h-2 w-2 animation-delay-200"></div>
                    <div class="animate-bounce bg-primary rounded-full h-2 w-2 animation-delay-400"></div>
                  </div>
                </div>
              </div>

              <div class="absolute-center" v-else>

                <div class="text-center mb-3 text-warning">
                  <FontAwesomeIcon :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
                </div>
                <div class="text-center mb-10">
                  <div class="text-3xl mb-2 dark:text-black-400">Access Restricted</div>
                  <div class="text-base text-gray-500 dark:text-black-400">
                    Your Check-in has not yet been finalized. We kindly encourage you to complete this process as soon
                    as possible.
                  </div>
                </div>
                <div class="text-center">
                  <router-link :to="{ name: 'one_on_one.ai_powered.check_in' }"
                    class="border border-primary text-primary p-3 rounded-lg hover:bg-primary hover:text-white dark:bg-primary dark:text-white">
                    Go to fill-up Check-in
                    <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
                  </router-link>
                </div>
              </div>

            </div>
            <Okrxs :one-on-one="oneOnOne" v-else-if="view == 'scoreboard'" />
            <SessionRecap :one-on-one="oneOnOne" v-else-if="view == 'recap'" />
            <CoachingLog :one-on-one="oneOnOne" v-else-if="view == 'coaching-log'" />
          </PerfectScrollbar>
        </div>
      </div>


      <!-- ai insights -->
      <div v-if="session.meta?.pre_meeting_insight_status" class="w-full h-full col-span-6 relative">

        <!-- purposely put outside the scrollbar to eliminate scroll when exporting
        in absolute centered -->
        <div v-if="oneOnOneStore().isExportPdfDownloaded" class="spinner-overlay flex flex-col items-center">
          <Spinner color="purple" size="10" />
          <div class="flex mt-2">
            <h2 class="text-lg font-medium ml-2 dark:text-white">Exporting...</h2>
          </div>
        </div>

        <div v-if="preMeetingInsightStatus == 'completed'">
          <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
            <div class="p-4">
              <div class="border-b pb-5 dark:border-b-gray-600">
                <div class="flex items-center text-md mb-2">
                  <div class="flex items-center mr-auto dark:text-white">
                    <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3 dark:text-white" />
                    <span class="line-clamp-1" v-tippy="`Pre-Meeting Insights for ${userMember?.profile?.full_name} -
                    ${userMember?.profile?.role}`">Pre-Meeting Insights for {{ userMember?.profile?.full_name }} -
                      {{ userMember?.profile?.role }}</span>

                    <div class="flex mx-3 space-x-1">
                      <UserAvatar v-if="userLeader" :id="userLeader?.user_id"
                        class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="userLeader" v-tippy="{
                          content: `<span class='capitalize text-sm'>${userLeader?.profile?.full_name} </br>(${userLeader?.profile?.role ? userLeader?.profile.role : 'Unassigned'}) </span>`,
                          placement: 'top'
                        }" />
                      <UserAvatar v-if="userMember" :id="userMember?.user_id"
                        class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="userMember" v-tippy="{
                          content: `<span class='capitalize text-sm'>${userMember?.profile?.full_name} </br>(${userMember?.profile?.role ? userMember?.profile.role : 'Unassigned'}) </span>`,
                          placement: 'top'
                        }" />
                    </div>
                  </div>

                  <!-- we'll add download button here -->
                  <Button size="sm" color="light" class="rounded-md !text-gray-700 dark:!bg-black-600 dark:focus:ring-0"
                    v-tippy="'Download AI generated summary'" @click="download">
                    <div class="flex items-center dark:text-white">
                      <Fa :icon="['fal', 'download']" class="mr-1"></Fa> Download
                    </div>
                  </Button>
                </div>
                <span class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded"
                  v-if="oneOnOne?.schedule">
                  {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'EEEE, dd MMM yyyy') + ` | ${timeSlot}`
                  }}
                </span>
              </div>

              <div id="exportPdf">
                <div class="export-name text-center mb-5 dark:text-white" style="display: none;">
                  <h2 class="text-md capitalize font-medium">{{ oneOnOne?.name + ' (' +
                    useDateFormatter().formatDate(oneOnOneStore().currentDate, 'LLL do, yyyy') + ')' }} | Pre-Meeting
                    Insights</h2>
                  <div>Member: {{ userMember?.profile?.full_name }}</div>
                  <div>Leader: {{ userLeader?.profile?.full_name }}</div>
                </div>
                <!-- generated insights -->
                <Generated :one-on-one="oneOnOne" :session="session" />
              </div>

            </div>
          </PerfectScrollbar>
        </div>

        <div v-else-if="preMeetingInsightStatus == 'failed'" class="absolute-center">
          <div class="flex flex-col items-center gap-3">
            <div>
              <Fa class="text-danger" size="4x" :icon="['fal', 'user-robot-xmarks']" />
            </div>
            <div class="text-center">
              <h2 class="text-lg font-medium dark:text-black-400">Something went wrong while generating AI insights...
              </h2>

              <button :disabled="isRequestingToGenerate" @click="generateAIInsights"
                class="text-primary border border-primary rounded px-3 mt-3 dark:border-white">
                <Spinner color="purple" class="my-1 dark:!text-white" v-if="isRequestingToGenerate" />
                <span v-else class="dark:text-white">Try Again</span>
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
    <div v-if="!hasEnoughAiCredits && !session.meta?.pre_meeting_insight_status"
      class="w-full h-full col-span-6 relative">
      <!-- Inform use that he doesn't have enough credits to view Pre-Meeting Insights -->
      <div class="absolute-center">
        <div class="flex flex-col items-center gap-3">
          <div>
            <Fa class="text-danger" size="4x" :icon="['fad', 'laptop-slash']" />
          </div>
          <div class="text-center">
            <h2 class="text-lg font-medium dark:text-black-400">You don't have enough credits to view Pre-Meeting
              Insights</h2>
            <div class="text-md mb-5 dark:text-black-400">
              Please top up your AI credits to view Pre-Meeting Insights.
            </div>
          </div>
          <div class="flex">
            <button
              v-if="usePermission().isAdmin()"
              @click="redirectToTopUp"
              class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg bg-primary text-white hover:bg-blue-800">
              Top up AI Credits
            </button>

            <button
              @click="redirectToMeeting"
              class="ml-3 px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200 shadow-sm">
              <Fa class="mr-2 text-md" :icon="['fal', 'arrow-right']" /> Proceed to Meeting
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- session not yet started, or the team-member has not yet the clicked the CHECK-IN button -->
  <div v-else>
    <div class="text-center absolute-center">
      <div class="flex justify-center">
        <LottieAnimation class="mb-10" path="/json/ai_powered/waiting-for-check-in.json" :loop="true"
          :autoplay="true" />
      </div>
      <div class="text-[30px] font-bold mb-3 dark:text-white">Waiting for Team Member Check-in</div>
      <div class="text-md mb-5 dark:text-black-400">
        Please wait for the Team Member to start the Check-in. You may send a reminder if needed.
      </div>
      <div>
        <!-- reload page button -->
        <button @click="reload"
          class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg bg-primary text-white hover:bg-blue-800">
          <Fa class="mr-2 text-md" :icon="['fal', 'arrow-rotate-left']" />Reload Page
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { format } from 'date-fns'
import { Spinner, Button } from 'flowbite-vue'
// @ts-ignore
import html2pdf from "html2pdf.js";
import { useRouter } from 'vue-router'

// enums
import Model from '@/enum/modules/Model'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { User } from '@/types/User/User'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common libs
import GetZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { aiInsightStore } from '@/stores/ai/ai_insight'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import CheckIn from '@/views/Organization/children/OneOnOnes/children/Detail/children/CheckIn/index.vue'
import Okrxs from '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'


// relative components
import SessionRecap from './components/SessionRecap/index.vue'
import Generated from './components/Generated/index.vue'
import SessionButton from './components/SessionButton.vue'
import GeneratedModal from './components/Generated/components/GeneratedModal.vue'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'
import CoachingLog from './components/CoachingLog/index.vue'
import useSubscription from '@/composables/utils/Subscription/useSubscription';
import usePermission from '@/composables/usePermission';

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

const router = useRouter()

// refs
const view = ref('check-in')
const busy = ref(false)
const generatedModal = ref<InstanceType<typeof GeneratedModal>>()
const isRequestingToGenerate = ref(false)


// computed
const preMeetingInsightStatus = computed(() => props.session?.meta?.pre_meeting_insight_status)
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
const authOneOnOneUser = computed(() => oneOnOneUsers.value?.find(i => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.user_id === authStore().user_id))
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)
const userLeader = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === leader.value?.user_id)
)

const timeSlot = computed(() => {
  var startTime = GetZonedTimeToUtc(props.oneOnOne?.schedule, props.oneOnOne?.schedule?.start_time)
  return format(startTime, 'h:mm a')
})

const userMemberTyped = computed<User>(() => userMember.value as User)
const hasEnoughAiCredits = computed(() => useSubscription().hasEnoughAICredits(Model.OneOnOne))

// functions
function reload() {
  location.reload()
}
function generateAIInsights() {
  isRequestingToGenerate.value = true
  aiInsightStore().generateAiInsights(props.session?.session_id as number, 'session', true)
    .then(() => {
      // refresh session data
      sessionStore().find(props.session?.session_id as number)
        .then(() => {
          isRequestingToGenerate.value = true
        })
    })
}

function download() {
  // @ts-ignore
  oneOnOneStore().isExportPdfDownloaded = true
}

function handleDownload() {
  busy.value = true;

  const element = document.getElementById('exportPdf')
  const filename = `AI_Pre_Meeting_Summary_${props.session?.session_date}.pdf`

  const options = {
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, allowTaint: true },
    jsPDF: { unit: 'pt', format: 'legal', orientation: 'portrait' },
    pagebreak: { after: ".macro" },
    margin: 20,
  };

  const buttonElements = element?.querySelectorAll('button');
  buttonElements?.forEach(button => button.style.visibility = 'hidden');
  element?.classList.add('print')
  html2pdf().from(element).set(options).save().then(() => {
    setTimeout(() => {
      busy.value = false
      oneOnOneStore().isExportPdfDownloaded = false

      buttonElements?.forEach(button => button.style.visibility = 'visible');
      element?.classList.remove('print');
    }, 500)
  });
}

function redirectToTopUp() {
  useSubscription().redirectToTopUp()
}

function redirectToMeeting() {
  router.push({ name: 'one_on_one.main' })
}

onMounted(() => {
  sessionStore().listen(props.oneOnOne.one_on_one_id, Model.OneOnOne)

  if (!props.session && authOneOnOneUser.value?.role == OneOnOneUserRole.Member) {
    router.push({ name: 'one_on_one.ai_powered.check_in' })
  }

  // redirected to wrap_up if session is completed and pmi_status is completed
  if (props.session?.status == 'completed' && props.session?.pmi_status == 'completed') {
    router.push({ name: 'one_on_one.ai_powered.wrap_up' });
  }
})

// watcher for generated modal for leader only
watch(
  () => props.session?.meta?.pre_meeting_insight_status,
  () => {
    if (generatedModal.value && preMeetingInsightStatus.value == 'completed') {
      if (member.value?.user_id != authStore().user_id) {
        generatedModal.value.show()
      }
    }
  }
)

watch(() => oneOnOneStore().isExportPdfDownloaded, (val) => {
  if (val) {
    handleDownload()
  }
}, { immediate: true })
</script>

<style lang="scss" scoped>
@keyframes bounce {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-5px);
  }
}

.animate-bounce {
  animation: bounce 1.2s infinite; // Slowed down the animation
}

.animation-delay-200 {
  animation-delay: 0.2s;
}

.animation-delay-400 {
  animation-delay: 0.4s;
}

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