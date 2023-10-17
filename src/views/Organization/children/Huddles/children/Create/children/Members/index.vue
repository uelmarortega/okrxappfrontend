<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2">Main Participants of the huddle</h6>
    <ParticipantList
      :participants="members"
      @remove-participant="removeMember"
      @sorted="handleSort($event, 'member')"
    />
    <AddParticipant label="Add Member" :selectedUsers="selectedMembers" @user-select="addMember" />

    <div class="mt-10">
      <h6 class="font-normal text-gray-900">Observers</h6>
      <h6 class="font-normal text-gray-600 mb-2">
        Observers can join and listen to the huddle, but usually do not take part on
        reporting/presenting their own priorities.
      </h6>
      <ParticipantList
        :participants="observers"
        @remove-participant="removeObserver"
        :hasDuration="false"
        @sorted="handleSort($event, 'observer')"
      />
      <AddParticipant
        label="Add Observer"
        :hasDuration="false"
        :selectedUsers="selectedObservers"
        @user-select="addObserver"
      />
    </div>
  </div>
</template>

<script setup>
import ParticipantList from './components/ParticipantList.vue'
import AddParticipant from './components/AddParticipant.vue'
import { userStore } from '@/stores/user'
import { onMounted, ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const members = ref([])
const observers = ref([])
const selectedMembers = ref([])
const selectedObservers = ref([])
const member_sort = ref(1)
const observer_sort = ref(1)

onMounted(() => {
  let authMember = userStore().entries.find((i) => i.user_id == props.form.members[0].user_id)

  members.value.push({
    user: authMember,
    duration: props.form.members[0].member_report_duration
  })
  member_sort.value += props.form.members[0].sort
})

function addMember(member) {
  if (isAlreadyAdded(member.user.user_id)) {
    return
  }

  addFormMember(member, 'member')

  members.value.push({
    user: member.user,
    duration: member.duration
  })

  selectedMembers.value.push(member.user.user_id)
}

function removeMember(member_id) {
  removeFormMember(member_id)
  members.value = members.value.filter((member) => member.user.user_id !== member_id)
  selectedMembers.value = selectedMembers.value.filter((id) => id !== member_id)
}

function addObserver(observer) {
  if (isAlreadyAdded(observer.user.user_id)) {
    return
  }

  addFormMember(observer, 'observer', false)

  observers.value.push({
    user: observer.user
  })

  selectedObservers.value.push(observer.user.user_id)
}

function removeObserver(observer_id) {
  removeFormMember(observer_id)
  observers.value = observers.value.filter((observer) => observer.user.user_id !== observer_id)
  selectedObservers.value = selectedObservers.value.filter((id) => id !== observer_id)
}

function addFormMember(member, role, hasDuration = true) {
  props.form.members.push({
    user_id: member.user.user_id,
    member_report_duration: hasDuration ? member.duration : null,
    role: role,
    sort: role === 'member' ? member_sort.value++ : observer_sort.value++
  })
}

function removeFormMember(member_id) {
  props.form.members = props.form.members.filter((member) => member.user_id !== member_id)
}

function isAlreadyAdded(user_id) {
  return props.form.members.find((member) => member.user_id == user_id) != null
}

function handleSort(data, role) {
  let sorted = data.map((i, index) => {
    return {
      user_id: i.user.user_id,
      sort: index + 1
    }
  })

  props.form.members = props.form.members.map((i) => {
    if (i.role === role) {
      let user = sorted.find((y) => y.user_id === i.user_id)

      return {
        ...i,
        sort: user.sort
      }
    }

    return { ...i }
  })
}
</script>
