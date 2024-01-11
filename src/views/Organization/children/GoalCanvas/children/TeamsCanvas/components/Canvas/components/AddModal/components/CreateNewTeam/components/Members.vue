<template>
    <div>
      <Draggable v-show="expanded" class="relative w-full" :list="memberHuddleUsers" @sorted="handleSorted"
              group="huddle_users" identifier-field="huddle_user_id">
              <template v-slot:body="{ item }">
                  <ParticipantItem :participant="item" @remove-participant="handleRemoveParticipant" />
              </template>
      </Draggable>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { computed,  ref } from 'vue'
    
  // common components
  import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
    
  // relative components
  import ParticipantItem from './ParticipantItem.vue'
    
    const props = defineProps({
      huddleUsers: {
        type: Array<any>,
        required: true
      },
    })
    
    const emits = defineEmits(['submitSort'])
    // state
    const expanded = ref(true)
    
    // computed
    const memberHuddleUsers: any = computed(() =>
      props.huddleUsers
        .filter((i: any) => i.role != 'observer').sort((a:any,b:any) => a.order - b.order)
    )
  
    // methods
    function handleSorted(data: Array<any>) {
      let index=0
      data.forEach(element => {
          element.order = index
          index++
      });
      emits('submitSort', data)
    }
    
    function handleRemoveParticipant(participant:any){
        let index = props.huddleUsers.findIndex((i:any) => i.user_id === participant.user_id)
        props.huddleUsers.splice(index, 1)
    }
    </script>
    