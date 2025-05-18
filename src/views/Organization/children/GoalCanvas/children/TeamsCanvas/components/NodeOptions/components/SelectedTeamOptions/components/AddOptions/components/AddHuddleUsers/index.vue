<template>
    <Modal ref="modal">
        <div class="w-[520px] bg-white rounded dark:bg-black-700">
            <div class="p-4 border-b-2 flex w-full h-[55px] dark:border-b-gray-600">
                <div class="w-full text-md font-semibold dark:text-white">Add new {{ addDetails }} for {{ selectedHuddle.team_name }}</div>
                <div class="w-[5px] flex justify-end items-center">
                    <Fa :icon="['fal', 'times']" @click="hide" class="dark:text-black-400" />
                </div>
            </div>
            <div class="p-4 w-full">
                <div class="mb-4">
                    <span class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400">Team Members</span>
                    <span class="text-sm leading-normal text-gray-400 font-bold dark:text-black-400" v-if="form.items.length > 0">({{ form.items.length }})</span>
                </div>
                <Members :huddle-users="form.items" :form="form"/>
                <AddMember label="Add Member" ref="handleAdd" :selectedUsers="selectedUsers"
                @user-select="handleAddParticipant($event, addDetails)" />
            </div>
            <div class="flex w-full justify-end pb-3 pr-2">
            <button class="bg-green-500 py-2 px-4 rounded-full text-white flex" @click="handleSubmit">
              <CheckMark/>
              <span class="mt-[3px]">
                  {{form.busy ? 'Saving...' : 'Save'}}
              </span>
            </button>
          </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import {ref, computed, type PropType } from 'vue';
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//stores
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleUserStore } from '@/stores/huddle/huddle_user';
//related component
import Members from './components/Members.vue'
import AddMember from './components/AddMembers.vue';
import CheckMark from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/EditModal/components/HuddleInfo/components/CheckMark.vue';
//type
import type { User } from '@/types/User/User';


interface Duration {
  duration: string
}

interface AdditionalType {
  role: string,
  order:Number,
  report_minutes:Number
}


type role = "member" | "observer"
type NewParticipant = User & AdditionalType & Duration

defineProps({
    addDetails:{
        type:String as PropType<role>,
        required:true
    }
})


 
const form = ref<Form>(
   new Form({
      items: [],
      eager_loads: ['user.profile', 'user.positions']
    })
  )

  
const selectedHuddle = computed(() => {
    return goalCanvasStore().currentItem
})

const selectedUsers = computed(() => {
    let userIds:any=[]
  form.value.items.map((member: { user_id: number; }) => {
        userIds.push(member.user_id)
    })

  selectedHuddle.value.huddle_users.map((member: { user_id: number; }) => {
        userIds.push(member.user_id)
    })
    return userIds
})


const modal = ref<typeof Modal>()

function show(){
 modal.value!.show()
}


function hide() {
  if (modal.value) {
    modal.value.hide()
    form.value.items=[]
  }
}

function handleAddParticipant(new_member: NewParticipant, role: role) {
  new_member.role = role
  if(form.value.items.length === 0){
    new_member.order = selectedHuddle.value.huddle_users.length+1
  }else{
    new_member.order = form.value.items[form.value.items.length-1].order+1
  }
  
  new_member.report_minutes = 2
  form.value.items.push(new_member)
}

function handleSubmit() {
  form.value.huddle_id = selectedHuddle.value.huddle_id

  // store selected users and store insert them as observers
  huddleUserStore().bulkStore(form.value).then((data:any) => {
    Object.values(data).forEach((i:any) =>
      i.forEach((element:any) => {
        goalCanvasStore().currentItem.huddle_users.push(element)
      })
    )
    
    hide()
  })
}


defineExpose({
    show
})

</script>