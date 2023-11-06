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

      <form class="px-8 pt-8 pb-6 "  @submit.prevent="addMember" @keydown="form.onKeydown($event)">
        <div class="w-full flex h-[75px]">
          <div class="w-1/2 position-relative pr-1 w-[210px]">
            <label class=" text-gray-700 text-[12px]">First Name</label>
            <FormInput
              class="mt-1  h-[15px]" 
              :form="form" 
              :field="'first_name'" />
          </div>
          <div class="w-1/2 position-relative pl-1 ml-5">
            <label class=" text-gray-700 text-[12px]">Last Name</label>
            <FormInput
              class="mt-1 h-[15px]" 
              :form="form" 
              :field="'last_name'" />
          </div>
        </div>
        <div class="w-full flex flex-col mb-9"  >
          <label class="mb-1 text-gray-700 text-[12px]">Email</label>
          <FormInput
            class="mt-1 h-[15px]" 
            :form="form" 
            :field="'email'" 
            :type="'email'" />
        </div>
        <div class="w-full flex flex-col"  >
          <label class="mb-1 text-gray-700 text-[12px]">Role</label>
          <FormInput
            class="mt-1 h-[15px]" 
            :form="form" 
            :field="'role'"  />
        </div>
        <div class="py-4">
          <span class="text-xs text-gray-400 font-semibold">Let people know the role of this team member.</span>
        </div>
        <div class="pt-2 text-center">
          <Button class="rounded-3xl py-[0.5rem] px-[0.8rem]" size="xs"> <span class="text-[14px] flex items-center"><spinner class="mr-2" v-if="form.busy"/>Send Invite</span></Button>
        </div>
      </form>
    </div>
  </Modal>
</template>
<script setup lang="ts">
//npm dependencies
import {  ref } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';
import FormInput from '../../../Detail/components/FormInput.vue'

//store
import { userStore } from '@/stores/user';

const modal: any = ref(null)

const emit = defineEmits(['reloadData'])

const form = ref<Form>(new Form({
    first_name: null,
    last_name:null,
    email:null,
    role:null,
  }))


function create() {
  modal.value.show()
}

function close(){
  modal.value.hide()
}

function addMember(){
  userStore().post(form.value).then(() =>{
    form.value.reset()
    modal.value.hide()
    emit('reloadData',{})
 })
}
</script>