<template>
    <div>
      <div class="px-60 pt-5 w-full">
        <div class="w-full flex mb-4">
            <div class="text-md font-semibold w-1/2">Team Members
           <span class="text-gray-500">({{ memberHuddleUsers.length }})</span>  
            </div>
            <div class="text-md font-semibold flex w-1/2 justify-end">
                <button class="px-3 py-1 rounded-sm border border-blue-500 text-sm text-indigo-500 hover:text-white hover:bg-blue-500" @click="openUserSelect">+ Add Member</button>
            </div>
        </div>
    </div>
        <PerfectScrollbar class="modal-sub-sub-content"> 
            <div class="px-60 pt-5 w-full">
                <Members  class="mb-7" :huddle-users="huddleUsers" :huddle="huddle" />
                <Observers  :huddle-users="huddleUsers" :huddle="huddle" />
            </div> 

        </PerfectScrollbar>
        <div class="px-60 pt-5 w-full">
        <AddMember label="Add Member" ref="handleAdd"
            @user-select="handleAddParticipant($event, 'member')" />
            </div>
        
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { type PropType, computed, ref, onMounted } from 'vue'
  import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
  
  // relative components
  import Members from './components/Members.vue'
  import Observers from './components/Observers.vue'
  import type { Huddle } from '@/types/Huddle/Huddle'
  import AddMember from './components/AddMembers.vue'
import type { User } from '@/types/User/User'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
  
interface Duration {
  duration: string
}

  type NewParticipant = User & Duration
  type Role = "member" | "observer"

const props = defineProps({
    huddle: {
      type: Object as PropType<Huddle>,
      required: true
    }
  })
  const handleAdd = ref()
// computed
const huddleUsers = computed(() => {
    return huddleUserStore().entries.filter((i:any) => i.huddle_id === props.huddle.huddle_id)
})

const memberHuddleUsers: any = computed(() =>
    huddleUsers.value
      .filter((i: any) => i.role !== 'observer')
  )
  
  const observers: any = computed(() =>
    huddleUsers.value
      .filter((i: any) => i.role === 'observer')
  )


  
function handleAddParticipant(new_member: NewParticipant, role: Role) {
  huddleUserStore()
    .post(new Form({
      'huddle_id': props.huddle.huddle_id,
      'user_id': new_member.user_id,
      'role': role,
      'report_minutes': new_member.duration,
      'order': getLatestOrder(role) + 1,
      'eager_loads': 'user.profile'
    }))
    .then((huddle_user: any) => {
        props.huddle?.huddle_users.push(huddle_user)
    })
    .catch(error => {
      console.error('error adding participant', error)
    })
}

function getLatestOrder(role: String) {
  if (role === 'member') {
    return memberHuddleUsers.value[memberHuddleUsers.value.length - 1].order
  } else {
    if (observers.value.length) {
      return observers.value[observers.value.length - 1].order
    } else {
      return 0
    }
  }
}
function openUserSelect(){
    handleAdd.value.handleClick()
}

onMounted(()=> {
  if(huddleUsers.value.length === 0){
    props.huddle.huddle_users.forEach((i:any) => {
      huddleUserStore().insert(i)
    })
  }
})
  
  </script>
  <style scoped>
  .modal-sub-sub-content{
      height: calc(89vh - 250px);
  }
  </style>
  
  