<template>
  <div class="">
    <h6 class="font-normal text-gray-900 dark:text-white">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2 dark:text-black-400">Main Participants of the huddle</h6>
    <HasError :form="form" field="members" />
    <div class="space-y-1">
      <AddParticipant label="Add Member" :selectedUsers="selectedUsers" @user-select="addMember" />
      <ParticipantList
        :participants="members"
        @remove-participant="removeMember"
        @sorted="handleSort"
        @update-report-minute="handleEditReportMinute"
      />
    </div>

    <div class="mt-10">
      <h6 class="font-normal text-gray-900 dark:text-white">Observers</h6>
      <h6 class="font-normal text-gray-600 mb-2 dark:text-black-400">
        Observers can join and listen to the huddle, but usually do not take part on
        reporting/presenting their own priorities.
      </h6>
      <div class="space-y-1">
        <AddParticipant
          label="Add Observer"
          :hasDuration="false"
          :selectedUsers="selectedUsers"
          @user-select="addObserver"
        />
        <ParticipantList
          :participants="observers"
          @remove-participant="removeObserver"
          @sorted="handleSort"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// components
import ParticipantList from './components/ParticipantList.vue'
import AddParticipant from './components/AddParticipant.vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

// vue
import { computed } from 'vue'

// types
import type { User } from '@/types/User/User'; 
interface ReportMinutes {
  report_minutes: number
}
type Participant = User & ReportMinutes

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const members = computed(() => {
  return props.form.members
    .filter((member: { role: string; }) => member.role === 'member' || member.role === 'leader')
    .map((member: { user: User; report_minutes: ReportMinutes; order: number; }) => {
      return {...member.user, report_minutes: member.report_minutes, order: member.order}
    })
    .sort((a: { order: number; }, b: { order: number; }) => a.order - b.order)
})
const observers = computed(() => {
  return props.form.members
    .filter((member: { role: string; }) => member.role === 'observer')
    .map((member: { user: User; report_minutes: ReportMinutes; order: number; }) => {
      return {...member.user, ...member.report_minutes, order: member.order}
    })
    .sort((a: { order: number; }, b: { order: number; }) => a.order - b.order)
})
const selectedUsers = computed(() => {
  return props.form.members.map((member: { user_id: number; }) => member.user_id)
})

function addMember(member: Participant) {
  if (isAlreadyAdded(member.user_id)) {
    return
  }

  if (props.form.errors.has('members')) {
    props.form.errors.clear('members')
  }

  addFormMember(member, 'member')
}

function removeMember(member_id: number) {
  removeFormMember(member_id, ['member', 'leader'])
}

function addObserver(observer: Participant) {
  if (isAlreadyAdded(observer.user_id)) {
    return
  }

  addFormMember(observer, 'observer')
}

function removeObserver(observer_id: number) {
  removeFormMember(observer_id, 'observer')
}

function addFormMember(member: Participant, role: string) {
  props.form.members.push({
    user_id: member.user_id,
    user: member,
    report_minutes: member.report_minutes,
    role: role,
    order: getLatestOrder(role) + 1
  })
}

function removeFormMember(member_id: number, role: string[] | string) {
  props.form.members = props.form.members
    .filter((member: { user_id: number; }) => member.user_id !== member_id)
    .map((member: { role: string; }, index: number) => {
      let role_match = Array.isArray(role) ? role.includes(member.role) : member.role === role
      return role_match ? { ...member, order: index + 1 } : { ...member }
    })
}

function handleEditReportMinute(details: {user_id: number, report_minutes: number}) {
  const member = props.form.members.find((member: { user_id: number; }) => member.user_id === details.user_id)

  if (member) {
    member.report_minutes = details.report_minutes
  }
}

function isAlreadyAdded(user_id: number) {
  return props.form.members.find((member: { user_id: number; }) => member.user_id == user_id) != null
}

function handleSort(participants: Participant[]) {
  let re_sorted = participants.map((i, index) => {
    return { user_id: i.user_id, order: index + 1 }
  })

  props.form.members = props.form.members.map((i: { user_id: number; }) => {
    let new_user = re_sorted.find((y) => y.user_id === i.user_id)
    return new_user ? { ...i, order: new_user.order } : { ...i }
  })
}

function getLatestOrder(role: string) {
  if (role === 'member') {
    return props.form.members.filter((member: { role: string; }) => member.role === 'member' || member.role === 'leader').length
  } else {
    return props.form.members.filter((member: { role: string; }) => member.role === 'observer').length
  }
}
</script>
