<template>
  <div class="flex flex-col" v-if="session">
    <div class="flex items-center p-4 border-b">
      <div class="text-lg mr-auto">Pre-meeting Insights</div>
      <div class="flex">

        <!-- MEMBER POV - Proceed to Session
        FACILITATOR POV - Start the Session -->

        <!-- MAKE SURE THIS WILL ENABLED IF MEETING TIME IS 0 AND
        CHECK-IN WAS FILLED-IN -->

        <!-- THIS SHOULD REDIRECT TO MAIN VIEW one_on_one.main -->

        <SessionButton v-if="authOneOnOneUser && session.meta?.pre_meeting_insight_status == 'completed'"
          :session="session" :oneOnOneUser="authOneOnOneUser" />
      </div>
    </div>

    <div class="gap-4 grid grid-cols-12 flex-1">
      <div class="w-full h-full flex flex-col"
        :class="session.meta?.pre_meeting_insight_status ? 'col-span-6 border-r' : 'col-span-12'">

        <div class="mt-4 pl-4">
          <div class="line-nav flex border-b">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'check-in' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'check-in'">Check-in</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'recap' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'recap'">Previous Meeting Recap</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'scoreboard' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'scoreboard'">Scoreboard</div>
          </div>
        </div>

        <div class="flex-1 relative">
          <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
            <div v-if="view == 'check-in'">
              <CheckIn v-if="session.meta?.pre_meeting_insight_status" :one-on-one="oneOnOne" :session="session" />
              <div class="absolute-center text-gray-500" v-else-if="member?.user_id != authStore().user_id">
                The Team Member's Check-in has not been completed. Please wait for the Team Member to complete the
                Check-in.
              </div>
              <div class="absolute-center" v-else>
                <router-link :to="{ name: 'one_on_one.ai_powered.check_in' }"
                  class="border border-primary text-primary p-3 rounded-lg">
                  Go to fill-up Check-in
                  <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
                </router-link>
              </div>
            </div>
            <Okrxs :one-on-one="oneOnOne" v-else-if="view == 'scoreboard'" />
            <Recap :one-on-one="oneOnOne" v-else-if="view == 'recap'" />
          </PerfectScrollbar>
        </div>
      </div>


      <!-- ai insights -->
      <div v-if="session.meta?.pre_meeting_insight_status" class="w-full h-full col-span-6 relative">
        <PerfectScrollbar v-if="preMeetingInsightStatus == 'completed'" ref="scrollable"
          class="!absolute h-full w-full">
          <div class="p-4">
            <div class="border-b pb-5">
              <div class="flex items-center text-md mb-2">
                <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3" />
                Pre-Meeting Insights for {{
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
              </div>
              <span class="text-primary font-semibold text-base bg-blue-100 p-1 px-2 rounded">
                {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'EEEE, dd MMM yyyy') }}
              </span>
            </div>


            <!-- generated insights -->
            <GeneratedInsights :one-on-one="oneOnOne" :session="session" />

          </div>
        </PerfectScrollbar>
        <div v-else class="absolute-center">
          <div class="flex flex-col items-center gap-3">
            <div>
              <Fa :icon="['fas', 'sparkles']" class="text-6xl text-primary animate-pulse" />
            </div>
            <div>
              <h2 class="text-lg font-medium animate-pulse">Generating AI Insights...</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <div class="absolute-center">
      <div class="text-gray-500">
        Please wait for the Team Member to complete his/her Check-in or remind the Team Member to complete the Check-in.
      </div>
      <div class=text-center>
        <!-- reload page button -->
        <button @click="reload" class="mt-4 bg-primary text-white px-4 py-2 rounded-lg">Reload Page</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'

// enums
import Model from '@/enum/modules/Model'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { sessionStore } from '@/stores/session/session'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import CheckIn from '@/views/Organization/children/OneOnOnes/children/Detail/children/CheckIn/index.vue'
import Okrxs from '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'

// relative components
import Recap from './components/recap/index.vue'
import GeneratedInsights from './components/generated/index.vue'
import SessionButton from './components/SessionButton.vue'
import { authStore } from '@/stores/auth'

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

// refs
const view = ref('check-in')

// computed
const preMeetingInsightStatus = computed(() => props.session?.meta?.pre_meeting_insight_status)
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
const authOneOnOneUser = computed(() => oneOnOneUsers.value?.find(i => i.user_id === authStore().user_id))
const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)
const userLeader = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === leader.value?.user_id)
)

// functions
function reload() {
  location.reload()
}

onMounted(() => {
  sessionStore().listen(props.oneOnOne.one_on_one_id, Model.OneOnOne)
})

</script>