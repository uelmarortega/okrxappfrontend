<template>
  <Button @click="create" class="rounded-md py-[0.4rem]" size="xs"> <span class="text-[12px]">+ Add New </span></Button>
  <Modal ref="modal">
    <div class="bg-white  rounded-md">
      <div class="p-4 border-b text-black text-[16px] font-semibold flex w-full">
        <div class="w-1/2">
          Add New Team Member
        </div>
        <div class="w-1/2 flex items-center justify-end" @click="close">      
          <Fa :icon="['fal', 'times']" class="text-gray-600 hover:text-gray-800" />
        </div>    
      </div>

<<<<<<< HEAD
      <form class="px-8 pt-8 pb-6 "  @submit.prevent="addMember" @keydown="form.onKeydown($event)">
=======
      <div class="px-8 pt-8 pb-6 ">
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
        <div class="w-full flex h-[75px]">
          <div class="w-1/2 position-relative pr-1 w-[210px]">
            <label class=" text-gray-700 text-[12px]">First Name</label>
            <FormInput
              class="mt-1  h-[15px]" 
              :form="form" 
<<<<<<< HEAD
              :field="'first_name'" />
=======
              :field="'sample'" 
              :noPadding="true" 
              :readonly=true />
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
          </div>
          <div class="w-1/2 position-relative pl-1 ml-5">
            <label class=" text-gray-700 text-[12px]">Last Name</label>
            <FormInput
              class="mt-1 h-[15px]" 
              :form="form" 
<<<<<<< HEAD
              :field="'last_name'" />
=======
              :field="'sample'" 
              :noPadding="true" 
              :readonly=true />
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
          </div>
        </div>
        <div class="w-full flex flex-col mb-9"  >
          <label class="mb-1 text-gray-700 text-[12px]">Email</label>
          <FormInput
            class="mt-1 h-[15px]" 
            :form="form" 
<<<<<<< HEAD
            :field="'email'"  />
=======
            :field="'sample'" 
            :noPadding="true" 
            :readonly=true />
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
        </div>
        <div class="w-full flex flex-col"  >
          <label class="mb-1 text-gray-700 text-[12px]">Role</label>
          <FormInput
            class="mt-1 h-[15px]" 
            :form="form" 
<<<<<<< HEAD
            :field="'role'"  />
=======
            :field="'sample'" 
            :noPadding="true" 
            :readonly=true />
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
        </div>
        <div class="py-4">
          <span class="text-xs text-gray-400 font-semibold">Let people know the role of this team member.</span>
        </div>
        <div class="pt-2 text-center">
          <Button class="rounded-2xl py-[0.5rem] px-[0.8rem]" size="xs"> <span class="text-[14px]">Send Invite</span></Button>
        </div>
<<<<<<< HEAD
      </form>
=======
      </div>
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
    </div>
  </Modal>
</template>
<script setup lang="ts">
//npm dependencies
import {  ref } from 'vue'
import { Button } from 'flowbite-vue'
// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';
import FormInput from '../../children/Detail/components/FormInput'

<<<<<<< HEAD
//store
import { userStore } from '@/stores/user';

=======
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
const modal: any = ref(null)


const form = ref<Form>(new Form({
<<<<<<< HEAD
    first_name: null,
    last_name:null,
    email:null,
    role:null,
=======
    sample: null
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
  }))


function create() {
  modal.value.show()
}

function close(){
  modal.value.hide()
}

<<<<<<< HEAD
function addMember(){
  userStore().post(form.value).then((data) =>{
    console.log(data)
  })
}
=======
>>>>>>> refs/remotes/origin/feature/add-team-member-on-team-member-list
</script>