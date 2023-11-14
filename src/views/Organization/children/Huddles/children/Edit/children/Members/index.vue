<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2">Main Participants of the huddle</h6>
    <HasError :form="form" field="members" />
    <ParticipantList
      :participants="form.participants.filter(participant => ['member', 'leader'].includes(participant.role))"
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
        :participants="form.participants.filter(participant => participant.role === 'observer')"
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

const selectedUsers = computed(() => {
  return props.form.participants.map((participant) => participant.user_id)
})
</script>
