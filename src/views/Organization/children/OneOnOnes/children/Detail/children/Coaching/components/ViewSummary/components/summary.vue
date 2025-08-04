<template>
  <div class="mx-auto">
    <div class="flex flex-col mb-5 justify-center items-center space-y-2">
      <img src="@/assets/logo/multiplai-okrx-logo.svg" class="h-[28px]" />
      <h1 class="text-2xl font-bold dark:text-white">Coaching</h1>
      <p class="bg-blue-100 px-2 py-0.5 rounded-md text-sm text-blue-900">Coaching Log #: Coaching - {{ coachingLogNo }}
      </p>
    </div>

    <div class="border-t my-4 dark:border-t-gray-600"></div>
    <div class="content mb-5">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-5 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'clipboard-list']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Session Details</h1>
        </div>
      </div>
      <div class="flex flex-wrap dark:text-black-800 px-5 py-3 bg-blue-50 dark:bg-black-600 rounded-md">
        <div class="flex flex-col gap-1 mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-800 text-sm font-medium dark:text-white">Leaders Name</div>
          <div class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium tracking-tight">
            {{ userLeader?.profile?.full_name }}
          </div>
        </div>

        <div class="flex flex-col gap-1 mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-800 text-sm font-medium dark:text-white">Team Member's Name</div>
          <div class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium">{{
            userMember?.profile?.full_name }}</div>
        </div>

        <div class="flex flex-col gap-1 mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-800 text-sm font-medium dark:text-white">Period of Coaching</div>
          <div class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium">{{ formattedCoachingPeriod }}
          </div>

          <div v-if="purpose == 'Performance Improvement Plan'" class="mt-2">
            <div class="mb-2 text-gray-800 text-sm font-medium dark:text-white">Purpose of Meeting</div>
            <div class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium">{{ purpose }}</div>
          </div>
        </div>

        <div class="flex flex-col gap-1 mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-800 text-sm font-medium dark:text-white">Action Item</div>
          <div class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium">{{ actionItem }}</div>
        </div>
      </div>
    </div>

    <div class="mb-5 page-break-avoid">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-5 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'list-check']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Topics Discussed</h1>
        </div>
      </div>
      <div
        class="text-base font-medium p-2 text-break dark:bg-black-600 dark:text-white rounded-md border border-gray-400"
        v-html="topicsDiscussed || '-'">
      </div>
    </div>

    <div class="mb-5 page-break-avoid">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-5 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'clock']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Desired Results</h1>
        </div>
      </div>
      <div
        class="text-base font-medium p-2 text-break dark:bg-black-600 dark:text-white rounded-md border border-gray-400"
        v-html="desiredResults || '-'">
      </div>
    </div>

    <div class="mb-5 page-break-avoid">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-4 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'user']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Team Member's Response & Commitments</h1>
        </div>
      </div>
      <div
        class="text-base font-medium p-2 text-break dark:bg-black-600 dark:text-white rounded-md border border-gray-400"
        v-html="memberResponse || '-'">
      </div>
    </div>

    <div class="mb-5 page-break-avoid">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-4 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'file']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Coach Feedback</h1>
        </div>
      </div>
      <div
        class="text-base font-medium p-2 text-break dark:bg-black-600 dark:text-white rounded-md border border-gray-400"
        v-html="coachFeedback || '-'">
      </div>
    </div>


    <div v-if="coachingLog.set_next_schedule" class="my-5">
      <div class="ml-3 flex items-center space-x-1 mb-4">
        <div>
          <Fa class="text-base w-4 h-4 text-gray-800 dark:text-black-400 mr-1" :icon="['fal', 'hourglass']" />
        </div>
        <div>
          <h1 class="text-base font-medium dark:text-white">Next Coaching Session</h1>
        </div>
      </div>
      <div class="flex gap-2 bg-blue-50 px-3 py-2 rounded-md mb-3 dark:bg-black-600">
        <div class="flex flex-col gap-2 grow">
          <div class="mb-1 text-gray-800 text-sm font-medium dark:text-white">Date</div>
          <p class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium dark:text-black-800">{{
            props.coachingLog.next_schedule_date ? format(parseISO(props.coachingLog.next_schedule_date), 'd MMM y') :
              '-'
          }}</p>
        </div>
        <div class="flex flex-col gap-2 grow">
          <div class="mb-1 text-gray-800 text-sm font-medium dark:text-white">Time</div>
          <p class="bg-white p-2 rounded-md border border-gray-500 text-sm font-medium dark:text-black-800">{{
            props.coachingLog.next_schedule_time ? props.coachingLog.next_schedule_time :
              '-'
          }}</p>
        </div>
      </div>
      <div class="mb-3" v-if="nextAgenda.length > 0">
        <div class="text-gray-800 text-base dark:text-white">
          Next Session Agenda
        </div>
        <ul class="list-disc ml-7 text-base dark:text-white">
          <li v-for="agenda in nextAgenda" :key="agenda.arbitrary_id">
            {{ agenda.text }}
          </li>
        </ul>
      </div>
    </div>

    <div class="content page-break-avoid">
      <div class="flex mb-2 mt-5">
        <div class="text-lg font-semibold dark:text-black-400">Acknowledgement</div>
      </div>
      <div class="flex flex-wrap">
        <div class="mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-500 text-sm dark:text-black-400">
            Team Leader
          </div>
          <div v-if="isAcknowledgedLeader && leaderSignature">
            <img :src="leaderSignature?.signature" class="signature-format-image" />
          </div>
          <div v-else-if="isAcknowledgedLeader && !leaderSignature"
            v-tippy="'Acknowledged, but the signature is broken or deleted. Please re-upload'"
            class="border flex justify-center items-center signature-format-image ">
            <Fa class="text-lg text-danger" :icon="['fas', 'signature-slash']" />
            <span class="ml-2 text-gray-500">Signature is broken</span>
          </div>
          <div class="text-base font-medium dark:text-black-400" v-if="isAcknowledgedLeader && isAcknowledgedLeaderAt">
            Signed, {{ isAcknowledgedLeaderAt }}
          </div>

          <div class="flex mt-2" v-if="userLeader">
            <div class="Leader">
              <UserAvatar :id="userLeader.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="userLeader" v-tippy="{
                  content: `<span class='capitalize text-sm'>${userLeader.profile?.full_name} </br>(Leader) </span>`,
                  placement: 'top'
                }" />
            </div>

            <div class="ml-3">
              <div class="font-medium text-left dark:text-white">
                {{ userLeader.profile?.full_name }}
              </div>
              <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left pb-4 dark:text-black-400">
                {{ userLeader.profile?.role || 'Unassigned' }}
              </div>
            </div>
          </div>
        </div>

        <div class="mb-2 w-full md:w-1/2 pr-2">
          <div class="text-gray-500 text-sm dark:text-black-400">
            Team Member
          </div>
          <div v-if="isAcknowledgedMember && memberSignature">
            <img :src="memberSignature?.signature" class="signature-format-image" />
          </div>
          <div v-else-if="isAcknowledgedMember && !memberSignature"
            v-tippy="'Acknowledged, but the signature is broken or deleted. Please re-upload'"
            class="border flex justify-center items-center signature-format-image ">
            <Fa class="text-lg text-danger" :icon="['fas', 'signature-slash']" />
            <span class="ml-2 text-gray-500">Signature is broken</span>
          </div>
          <div class="text-base font-medium dark:text-black-400" v-if="isAcknowledgedMember && isAcknowledgedMemberAt">
            Signed, {{ isAcknowledgedMemberAt }}
          </div>

          <div class="flex mt-2" v-if="userMember">
            <div class="Leader">
              <UserAvatar :id="userMember.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32"
                :user="userMember" v-tippy="{
                  content: `<span class='capitalize text-sm'>${userMember.profile?.full_name} </br>(Member) </span>`,
                  placement: 'top'
                }" />
            </div>

            <div class="ml-3">
              <div class="font-medium text-left dark:text-white">
                {{ userMember.profile?.full_name }}
              </div>
              <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left pb-2 dark:text-black-400">
                {{ userMember.profile?.role || 'Unassigned' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { format, parseISO } from "date-fns"

// stores
import { userStore } from '@/stores/user'
import { userSignatureStore } from '@/stores/user_signature/user_signature'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'


const props = defineProps({
  coachingLog: {
    type: Object,
    required: true
  },
  oneOnOneUsers: {
    type: Array,
    required: true
  },
})

const coachingLogNo = computed(() => props.coachingLog?.coaching_log_id)
const formattedCoachingPeriod = computed(() => {
  try {
    return format(parseISO(props.coachingLog?.coaching_period_start_date), 'd MMM y') + ' - ' + format(parseISO(props.coachingLog?.coaching_period_end_date), 'd MMM y')
  } catch (error) {
    return '-'
  }
})
const purpose = computed(() => {
  var purposes = [
    { value: 'performance', text: 'Performance' },
    { value: 'policy', text: 'Policy' },
    { value: 'values_and_culture', text: 'Values & Culture' },
    { value: 'performance_improvement_plan', text: 'Performance Improvement Plan' },
  ]

  return purposes.find(i => i.value == props.coachingLog?.purpose)?.text || '-'
})
const actionItem = computed(() => {
  var action_items = [
    { value: 'goal_setting', text: 'Goal Setting' },
    { value: 'follow_up_on_previous_discussion', text: 'Follow-up on the Previous Discussion' },
    { value: 'change_previous_agreements', text: 'Change Previous Agreements' },
    { value: 'coaching_concluded', text: 'Coaching Concluded' }
  ]

  return action_items.find(i => i.value == props.coachingLog?.action_item)?.text || '-'
})
const topicsDiscussed = computed(() => {
  const raw = props.coachingLog?.topics_discussed || ''
  return raw.replace(/[\n\r]/g, '<br/>');
})
const desiredResults = computed(() => {
  const raw = props.coachingLog?.desired_results || ''
  return raw.replace(/[\n\r]/g, '<br/>');
})
const memberResponse = computed(() => {
  const raw = props.coachingLog?.team_member_response || ''
  return raw.replace(/[\n\r]/g, '<br/>');
})
const coachFeedback = computed(() => {
  const raw = props.coachingLog?.coach_feedback || ''
  return raw.replace(/[\n\r]/g, '<br/>');
})

const nextAgenda = computed(() => {
  if (props.coachingLog) {
    return props.coachingLog.next_agenda_json || []
  }
  return []
})

const isAcknowledgedLeader = computed(() => {
  if (props.coachingLog?.leader_acknowledged) {
    return props.coachingLog?.leader_acknowledged || false
  }
  return
})

const isAcknowledgedMember = computed(() => {
  if (props.coachingLog?.member_acknowledged) {
    return props.coachingLog?.member_acknowledged || false
  }
  return
})

const isAcknowledgedLeaderAt = computed(() => {
  if (props.coachingLog?.leader_acknowledged_at) {
    return format(parseISO(props.coachingLog?.leader_acknowledged_at), 'd MMM y, h:mm a')
  }
  return
})
const isAcknowledgedMemberAt = computed(() => {
  if (props.coachingLog?.member_acknowledged_at) {
    return format(parseISO(props.coachingLog?.member_acknowledged_at), 'd MMM y, h:mm a')
  }
  return
})

const userMember = computed(() => {
  // @ts-ignore
  // const member_id = props.oneOnOneUsers.find((i: any) => i.role == 'member')?.user_id
  const member_id = props.coachingLog?.member_id
  return userStore().entries.find((i: any) => i.user_id == props.coachingLog?.member_id || i.user_id == member_id)
});

const userLeader = computed(() => {
  // @ts-ignore
  // const leader_id = props.oneOnOneUsers.find((i: any) => i.role == 'leader')?.user_id
  const leader_id = props.coachingLog?.leader_id
  return userStore().entries.find((i: any) => i.user_id == props.coachingLog?.leader_id || i.user_id == leader_id)
});

const memberSignature = computed(() => {
  // @ts-ignore
  const member_id = props.coachingLog?.member_id

  if (!userSignatureStore().entries.find((i) => i.user_id == userMember.value?.user_id || i.user_id == member_id)) {
    userSignatureStore().get({
      params: {
        user_ids: [member_id]
      }
    })
  }
  return userSignatureStore().entries.find((i) => i.user_id == userMember.value?.user_id || i.user_id == member_id)
});

const leaderSignature = computed(() => {
  // @ts-ignore
  const leader_id = props.coachingLog?.leader_id
  if (!userSignatureStore().entries.find((i) => i.user_id == userLeader.value?.user_id || i.user_id == leader_id)) {
    userSignatureStore().get({
      params: {
        user_ids: [leader_id]
      }
    })
  }
  return userSignatureStore().entries.find((i) => i.user_id == userLeader.value?.user_id || i.user_id == leader_id)
});


</script>

<style lang="scss" scoped>
.custom-border-left {
  border-left: 2px solid #4D11F6;
}

.signature-format-image {
  width: 100%;
  height: 60px;
}

.text-break {
  word-break: break-word !important;
  word-wrap: break-word !important;
}

.page-break-avoid {
  page-break-inside: avoid;
}
</style>