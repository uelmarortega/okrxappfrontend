<template>
  <TeamName :form="form" />
  <div class="mt-4">
    <span class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400">Team Members</span>
  </div>
  <Members :huddle-users="form.members" :form="form" @submitSort="newSorted" />
  <AddMember label="Add Member" ref="handleAdd" :selectedUsers="selectedUsers"
    @user-select="handleAddParticipant($event, 'member')" />
  <div v-if="form.errors.has('members')" class="text-danger py-3">Please select at least 1 member</div>
</template>
<script setup lang="ts">
//npm
import { computed } from 'vue';
//related component
import TeamName from '../../../EditModal/components/HuddleInfo/components/TeamName.vue';
import Members from './components/Members.vue'
import AddMember from './components/AddMembers.vue'

//type
import type { User } from '@/types/User/User'

interface Duration {
  duration: string
}

interface AdditionalType {
  role: string,
  order: Number,
  report_minutes: Number
}


type role = "member" | "observer"
type NewParticipant = User & AdditionalType & Duration

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const selectedUsers = computed(() => {
  return props.form.members.map((member: { user_id: number; }) => member.user_id)
})

function handleAddParticipant(new_member: NewParticipant, role: role) {
  new_member.role = role
  new_member.order = props.form.members.length + 1
  new_member.report_minutes = 2
  props.form.members.push(new_member)
}

function newSorted(data: Array<any>) {
  props.form.members = data
}

</script>