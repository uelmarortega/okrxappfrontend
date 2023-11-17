<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2">Main Participants of the huddle</h6>
    <HasError :form="form" field="members" />
    <ParticipantList
      :participants="members"
      @remove-participant="removeMember"
      @sorted="handleSort"
    />
    <AddParticipant label="Add Member" :selectedUsers="selectedUsers" @user-select="addMember" />

    <div class="mt-10">
      <h6 class="font-normal text-gray-900">Observers</h6>
      <h6 class="font-normal text-gray-600 mb-2">
        Observers can join and listen to the huddle, but usually do not take part on
        reporting/presenting their own priorities.
      </h6>
      <ParticipantList
        :participants="observers"
        @remove-participant="removeObserver"
        @sorted="handleSort"
      />
      <AddParticipant
        label="Add Observer"
        :hasDuration="false"
        :selectedUsers="selectedUsers"
        @user-select="addObserver"
      />
    </div>
  </div>
</template>

<script setup>
import ParticipantList from './components/ParticipantList.vue'
import AddParticipant from './components/AddParticipant.vue'
import { HasError } from 'vform/src/components/tailwind'

import { userStore } from '@/stores/user'
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const members = ref([])
const observers = ref([])
const member_sort = ref(1)
const observer_sort = ref(1)
const selectedUsers = computed(() => {
  return props.form.members.map((member) => member.user_id)
})

onMounted(() => {
  let authMember = userStore().entries.find((i) => i.user_id == props.form.members[0].user_id)

  members.value.push({
    ...authMember,
    duration: props.form.members[0].report_minutes
  })
  member_sort.value += props.form.members[0].order
})

function addMember(member) {
  if (isAlreadyAdded(member.user_id)) {
    return
  }

  if (props.form.errors.has('members')) {
    props.form.errors.clear('members')
  }

  addFormMember(member, 'member')

  members.value.push({
    ...member,
    duration: member.duration
  })
}

function removeMember(member_id) {
  removeFormMember(member_id, ['member', 'leader'])
  members.value = members.value.filter((member) => member.user_id !== member_id)
  member_sort.value--
}

function addObserver(observer) {
  if (isAlreadyAdded(observer.user_id)) {
    return
  }

  addFormMember(observer, 'observer')

  observers.value.push({
    ...observer
  })
}

function removeObserver(observer_id) {
  removeFormMember(observer_id, 'observer')
  observers.value = observers.value.filter((observer) => observer.user_id !== observer_id)
  observer_sort.value--
}

function addFormMember(member, role) {
  props.form.members.push({
    user_id: member.user_id,
    report_minutes: member.duration,
    role: role,
    order: role === 'member' ? member_sort.value++ : observer_sort.value++
  })
  console.info(props.form.members)
}

function removeFormMember(member_id, role) {
  props.form.members = props.form.members
    .filter((member) => member.user_id !== member_id)
    .map((member, index) => {
      let role_match = Array.isArray(role) ? role.includes(member.role) : member.role === role
      return role_match ? { ...member, order: index + 1 } : { ...member }
    })
}

function isAlreadyAdded(user_id) {
  return props.form.members.find((member) => member.user_id == user_id) != null
}

function handleSort(members) {
  let re_sorted = members.map((i, index) => {
    return { user_id: i.user_id, order: index + 1 }
  })

  props.form.members = props.form.members.map((i) => {
    let new_user = re_sorted.find((y) => y.user_id === i.user_id)
    return new_user ? { ...i, order: new_user.order } : { ...i }
  })
}
</script>
