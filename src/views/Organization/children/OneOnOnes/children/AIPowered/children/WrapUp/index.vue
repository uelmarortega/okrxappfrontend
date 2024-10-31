<template>
  <!-- <pre>{{ currentSession }}</pre> -->
  <div class="flex flex-col" v-if="currentSession">

    <div class="flex items-center p-4 border-b">
      <div class="text-lg mr-auto"> Post-meeting Insights</div>
    </div>

    <div class="gap-4 grid grid-cols-12 flex-1">
      <div class="w-full h-full flex flex-col"
        :class="currentSession.meta?.pre_meeting_insight_status ? 'col-span-6 border-r' : 'col-span-12'">


        <!-- added changes to display this section only if insight status is completed -->
        <div class="mt-4 pl-4" v-if="currentSession.meta?.pre_meeting_insight_status">
          <div class="line-nav flex border-b">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'recap' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'recap'">Meeting Recap</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'scoreboard' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'scoreboard'">Scoreboard</div>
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
      <div v-if="currentSession.meta?.pre_meeting_insight_status" class="w-full h-full col-span-6 relative">
        <PerfectScrollbar v-if="preMeetingInsightStatus == 'completed'" ref="scrollable"
          class="!absolute h-full w-full">
          <div class="p-4">
            <div class="border-b pb-5">
              <div class="flex items-center text-md mb-2">
                <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3" />
                Post-Meeting Insights for {{
                  userMember?.profile?.full_name
                }} -
                {{ userMember?.profile?.role }}

                <div class="flex ml-3 space-x-1">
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

                <!-- we'll add download button here -->
              </div>
              <!-- we use currentSession date here not the 1:1 current date -->
              <span class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded" v-if="oneOnOne?.schedule">
                {{ useDateFormatter().formatDate(currentSession?.session_date, 'EEEE, dd MMM yyyy') + ` | ${timeSlot}`
                }}
              </span>
            </div>


            <!-- generated insights -->
            <Generated :one-on-one="oneOnOne" :session="currentSession" />

          </div>
        </PerfectScrollbar>
        <div v-else-if="preMeetingInsightStatus == 'failed'" class="absolute-center">
          <div class="flex flex-col items-center gap-3">
            <div>
              <Fa class="text-danger" size="4x" :icon="['fal', 'user-robot-xmarks']" />
            </div>
            <div class="text-center">
              <h2 class="text-lg font-medium">Something went wrong while generating AI insights...</h2>

              <button :disabled="isRequestingToGenerate" @click="generateAIInsights"
                class="text-primary border border-primary rounded px-3 mt-3">
                <Spinner class="my-1" v-if="isRequestingToGenerate" />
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
              <h2 class="text-lg font-medium animate-pulse">Generating AI Insights...</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import { format } from 'date-fns'
import { useRouter } from 'vue-router'
import { Spinner } from 'flowbite-vue'

// enums
import Model from '@/enum/modules/Model'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// common libs
import GetZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Okrxs from '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'


// relative components
import SessionRecap from './components/SessionRecap/index.vue'
import Generated from './components/Generated/index.vue'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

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
const view = ref('recap')
const isRequestingToGenerate = ref(false)

// computed

const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === props.oneOnOne.one_on_one_id && i.sessionable_type === Model.OneOnOne && i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)
const preMeetingInsightStatus = computed(() => currentSession.value?.meta?.pre_meeting_insight_status)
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

const authUser = authOneOnOneUser.value;
const isMemberRole = authUser?.role === OneOnOneUserRole.Member;
const isLeaderRole = authUser?.role === OneOnOneUserRole.Leader;

const timeSlot = computed(() => {
  var startTime = GetZonedTimeToUtc(props.oneOnOne?.schedule, props.oneOnOne?.schedule?.start_time)
  return format(startTime, 'h:mm a')
})

function generateAIInsights() {
  isRequestingToGenerate.value = true
  aiInsightStore().generateAiInsights(currentSession.value?.session_id as number, 'session', true)
    .then(() => {
      // refresh session data
      sessionStore().find(currentSession.value?.session_id as number)
        .then(() => {
          isRequestingToGenerate.value = true
        })
    })
}

onMounted(() => {

  sessionStore().listen(props.oneOnOne.one_on_one_id, Model.OneOnOne);

  // If no session exists, redirect based on user role
  if (!currentSession.value) {
    if (isMemberRole) {
      router.push({ name: 'one_on_one.ai_powered.check_in' });
    } else if (isLeaderRole) {
      router.push({ name: 'one_on_one.ai_powered.insights' });
    }
  }

  // If session exists but pmi_status is null, redirect to insights
  if (currentSession.value && currentSession.value.pmi_status === null) {
    if (isLeaderRole || isMemberRole) {
      router.push({ name: 'one_on_one.ai_powered.insights' });
    }
  }

  // If session is completed, redirect to wrap-up
  if (currentSession.value && currentSession.value.pmi_status === 'completed') {
    router.push({
      name: 'one_on_one.ai_powered.wrap_up',
      params: { one_on_one_id: currentSession.value.sessionable_id },
      query: { session_date: currentSession.value.session_date }
    });
  }

});

</script>