<template>
  <div class="w-full mx-auto py-[50px] px-60" v-if="employmentDetail" v-permission="'Team Members.view-all|Team Members.view-own'" >
    <p class="sub-content-label mb-1 text-black-900 font-semibold text-[15px]">General Details</p>
    <span class="text-gray-600">Only authorized administrators have the ability to edit these fields.</span>
    <GeneralDetails :employment-detail="employmentDetail" :current_member="current_member" v-if="current_member"/>
    <p class="sub-content-label mb-0 text-black-900 font-semibold text-[15px]">Client Details</p>
    <ClientDetails :employment-detail="employmentDetail"/>
    <p class="sub-content-label mb-3 text-black-900 font-semibold text-[15px]">Set-up and Accessibility</p>
    <SetUpAndAccessibilty :employment-detail="employmentDetail"/>
  </div>
</template>
<script setup lang="ts">
//npm 
import { type PropType, ref, computed, onMounted} from 'vue'

//related components
import GeneralDetails from './components/GeneralDetails/index'
import ClientDetails from './components/ClientDetails/index'
import SetUpAndAccessibilty from './components/Set-upAndAccessibility/index'

//type
import type { User } from '@/types/User/User'

//store
import { employmentDetailsStore } from '@/stores/employment/employment_details'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const form = ref<Form>(new Form({
  user_id: '',
  work_email:''
}))

const employmentDetail = computed(() => {
   let entry = employmentDetailsStore().entries.find((user: any) => user.user_id == props.current_member.user_id)   
   return entry ? entry : props.current_member?.employment_detail  
})

function storeGeneral() {
  if(!props.current_member?.employment_detail){
      form.value.fill(props.current_member)
      form.value.work_email = props.current_member?.email
      employmentDetailsStore().post(form.value)
  }
}

onMounted(async () => {
    storeGeneral()
    
})
</script>