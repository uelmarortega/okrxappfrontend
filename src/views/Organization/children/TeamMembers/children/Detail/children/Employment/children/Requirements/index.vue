<template>
    <div class="w-full mx-auto py-[50px] px-60" v-permission="'Team Members.view-all|Team Members.view-own'" >
    <p class="sub-content-label mb-1 text-black-900 font-semibold text-[15px]">Employment Requirements</p>
    <span class="text-gray-600">Only authorized administrators have the ability to edit these fields.</span>
    <div class="w-full mt-6" >
    <div class="w-full flex "  >
        <div class="w-1/2 position-relative">
            <BIRTIN :employment_requirement="employmentRequirement"/>
        </div>
        <div class="w-1/2 position-relative" >
            <SSSNumber :employment_requirement="employmentRequirement"/>
        </div>
    </div>
    <div class="w-full flex"  >
        <div class="w-1/2 position-relative">
            <HDMFNumber :employment_requirement="employmentRequirement"/>
        </div>
        <div class="w-1/2 position-relative" >
            <PHICNumber  :employment_requirement="employmentRequirement"/>
        </div>
    </div>
    <div class="w-full flex"  >
        <div class="w-1/2 position-relative">
            <UMIDNumber :employment_requirement="employmentRequirement"/>
        </div>
    </div>
</div> 
  </div>
</template>
<script setup lang="ts">
//npm 
import { type PropType, computed, ref, onMounted} from 'vue'

//related components
import BIRTIN from './components/BIRTIN.vue'
import SSSNumber from './components/SSSNumber.vue'
import HDMFNumber from './components/HDMFNumber.vue'
import PHICNumber from './components/PHICNumber.vue'
import UMIDNumber from './components/UMIDNumber.vue'

//type
import type { User } from '@/types/User/User'

//store
import { employmentRequirementStore } from '@/stores/employment/employment_requirement'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const employmentRequirement= computed(() => {
   let entry = employmentRequirementStore().entries.find((user: any) => user.user_id == props.current_member.user_id)   
   return entry ? entry : props.current_member?.employment_requirement  
})


const form = ref<Form>(new Form({
  user_id: ''
}))


function storeRequirement() {
  if(!props.current_member?.employment_requirement){
      form.value.fill(props.current_member)
      form.value.work_email = props.current_member?.email
      employmentRequirementStore().post(form.value)
  }
}

onMounted(async () => {
    storeRequirement()
    
})

</script>