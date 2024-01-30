<template>
    <div>
      <ParticipantItem class="mb-2" v-for="huddleUser in huddleUsers" :key="huddleUser.huddle_user_id" :participant="huddleUser" @remove-participant="handleRemoveParticipant" />
    </div>
  </template>
  <script setup lang="ts">
  // relative components
  import ParticipantItem from './ParticipantItem.vue'
    
    const props = defineProps({
      huddleUsers: {
        type: Array<any>,
        required: true
      },
    })

    function handleRemoveParticipant(participant:any){
        let index = props.huddleUsers.findIndex((i:any) => i.user_id === participant.user_id)
        props.huddleUsers.splice(index, 1)
    }
    </script>
    