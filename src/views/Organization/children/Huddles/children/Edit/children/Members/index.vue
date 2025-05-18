<template>
  <div class="">
    <h6 class="font-normal text-gray-900 dark:text-white">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2 dark:text-black-400">Main Participants of the huddle</h6>
    <ParticipantList id="member-list" :participants="members" @remove-participant="handleRemoveParticipant"
      @change-role="handleChangeRole" @resend-invitation="handleResendInvitation" @sorted="handleSorted" />
    <AddParticipant label="Add Member" :selectedUsers="selectedUsers"
      @user-select="handleAddParticipant($event, 'member')" />

    <div class="mt-10">
      <h6 class="font-normal text-gray-900 dark:text-white">Observers</h6>
      <h6 class="font-normal text-gray-600 mb-2 dark:text-black-400">
        Observers can join and listen to the huddle, but usually do not take part on
        reporting/presenting their own priorities.
      </h6>
      <ParticipantList id="observer-list" :participants="observers" @remove-participant="handleRemoveParticipant"
        @resend-invitation="handleResendInvitation" @sorted="handleSorted" />
      <AddParticipant label="Add Observer" :hasDuration="false" :selectedUsers="selectedUsers"
        @user-select="handleAddParticipant($event, 'observer')" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import ParticipantList from './components/ParticipantList.vue'
import AddParticipant from './components/AddParticipant.vue'

//dependencies
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import axios from 'axios'

//store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

//types
import type { User } from '@/types/User/User'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
interface Duration {
  duration: string
}
type NewParticipant = User & Duration
type Participant = HuddleUser & NewParticipant
type Role = "member" | "observer"

//props
const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

//data
const route = useRoute()
const members = computed(() => {
  return props.form.participants
    .filter((participant: { role: string }) => ['member', 'leader', 'secondary_leader'].includes(participant.role))
    .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
})
const observers = computed(() => {
  return props.form.participants
    .filter((participant: { role: string }) => participant.role === 'observer')
    .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
})
const selectedUsers = computed(() => {
  return props.form.participants.map((participant: { user_id: number }) => participant.user_id)
})

//functions
function handleAddParticipant(new_member: NewParticipant, role: Role) {
  huddleUserStore()
    .post(new Form({
      'huddle_id': route.params.huddle_id,
      'user_id': new_member.user_id,
      'role': role,
      'report_minutes': new_member.duration,
      'order': getLatestOrder(role) + 1,
      'eager_loads': 'user.profile'
    }))
    .then((huddle_user: any) => {
      props.form.participants.push({
        ...huddle_user,
        ...huddle_user.user,
      })
    })
    .catch(error => {
      console.error('error adding participant', error)
    })
}

function handleRemoveParticipant(member: Participant) {
  huddleUserStore()
    .delete(member.huddle_user_id)
    .then(() => {
      props.form.participants = props.form.participants.filter((participant: { huddle_user_id: number }) => participant.huddle_user_id !== member.huddle_user_id)
    })
    .catch(error => {
      console.log('error removing member', error)
    })
}

function handleChangeRole(member: { participant: Participant, role: String }) {
  huddleUserStore()
    .patch(
      Number(member.participant.huddle_user_id),
      new Form({
        role: member.role
      })
    )
    .then(() => {
      const editedParticipant = props.form.participants.find((p: Participant) => p.huddle_user_id === member.participant.huddle_user_id)
      if (editedParticipant) {
        editedParticipant.role = member.role
      }
    })
    .catch(error => {
      console.log('error change role to member', error)
    })
}

function handleResendInvitation(participant: Participant) {
  axios.post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/huddle_users/${participant.huddle_user_id}/resend_invitation`)
    .then((result: any) => {
      console.log(result)
    })
}

function handleSorted(participants: Array<Participant>) {
  let re_sorted = participants.map((i: Participant, index: number) => ({
    huddle_user_id: i.huddle_user_id,
    order: index + 1,
    role: i.role
  }))

  huddleUserStore().sort({
    sort_data: re_sorted
  }).then(() => {
    props.form.participants = props.form.participants.map((i: Participant) => {
      let new_sorted = re_sorted.find((y) => y.huddle_user_id === i.huddle_user_id)
      return new_sorted ? { ...i, order: new_sorted.order } : { ...i }
    })
  })
}

function getLatestOrder(role: Role) {
  if (role === 'member') {
    return members.value[members.value.length - 1].order
  } else {
    if (observers.value.length) {
      return observers.value[observers.value.length - 1].order
    } else {
      return 0
    }
  }
}
</script>
