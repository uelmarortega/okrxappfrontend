<template>
  <div>
    <div class="flex items-center p-4 border-b">
      <div class="text-lg mr-auto">Pre-meeting Insights</div>
      <div class="flex">

        <!-- MEMBER POV - Proceed to Session
        FACILITATOR POV - Start the Session -->

        <!-- MAKE SURE THIS WILL ENABLED IF MEETING TIME IS 0 AND
        CHECK-IN WAS FILLED-IN -->

        <!-- THIS SHOULD REDIRECT TO MAIN VIEW one_on_one.main -->

        <button type="button" :class="[
          'px-3 py-2 text-base font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300',
          'text-white border border-[#1560F6] bg-[linear-gradient(110deg,#1560F6,45%,#0f4acb,55%,#1560F6)] bg-[length:200%_100%] animate-shimmer'
        ]">
          <span>Proceed to Session</span>
          <Fa class="ml-2 text-md" :icon="['fal', 'arrow-right']" />
        </button>
      </div>
    </div>

    <div class="gap-4 grid grid-cols-12">
      <div class="w-full h-full col-span-6 border-r">

        <div class="my-4 pl-4">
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

        <div class="pl-3">
          <CheckIn :one-on-one="oneOnOne" :session="session" v-if="view == 'check-in'" />
          <Okrxs :one-on-one="oneOnOne" v-if="view == 'scoreboard'" />
          <Recap :one-on-one="oneOnOne" v-if="view == 'recap'" />
        </div>
      </div>


      <!-- ai insights -->
      <div class="w-full h-full col-span-6">

        <div class="p-4">
          <div class="border-b pb-5">
            <div class="flex items-center text-md mb-2">
              <Fa :icon="['fas', 'sparkles']" class="text-primary mr-3" />
              Pre-Meeting Insights for {{
          userMember?.profile?.full_name
        }} -
              {{ userMember?.profile?.role }}

              <div class="flex ml-3 space-x-1">
                <!-- @vue-ignore -->
                <UserAvatar :id="userLeader?.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                  :user="userLeader" v-tippy="{
          content: `<span class='capitalize text-sm'>${userLeader?.profile?.full_name} </br>(${userLeader?.profile?.role ? userLeader?.profile.role : 'Unassigned'}) </span>`,
          placement: 'top'
        }" />
                <!-- @vue-ignore -->
                <UserAvatar :id="userMember?.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                  :user="userMember" v-tippy="{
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
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'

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

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
// import Recorder from '@/components/atomic-design/molecules/Session/Recorder/index.vue';

// relative components
import CheckIn from '@/views/Organization/children/OneOnOnes/children/Detail/children/CheckIn/index.vue'
import Okrxs from '@/views/Organization/children/OneOnOnes/children/Detail/children/Okrxs/index.vue'
import Recap from './components/recap/index.vue'
import GeneratedInsights from './components/generated/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  }
})

const view = ref('check-in')
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))

const userMember = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id)
)
const userLeader = computed(() =>
  userStore().entries.find((entry: any) => entry.user_id === leader.value?.user_id)
)

</script>