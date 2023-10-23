<template>
    <FormSelect 
      :size="'sm'" 
      :options="useMemberUtility().emergencyContactOptions"
      :widthSize="'w-[180px] px-[2px]'" 
      :style="2" 
      :model-value="covenrtValue(form.as_emergency_contact)" 
      :for="'as_emergency_contact'"
      @update:modelValueFormSelect="updateEmploymentDependent" />
</template>
<script setup lang="ts">
//npm
import { ref , type PropType, onMounted} from 'vue';

//related components
import FormSelect from '../../../../../components/FormSelect.vue';

//type
import type { EmploymentDependent } from '@/types/Employment/EmploymentDependent'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//store
import { employmentDependentStore } from '@/stores/employment/employment_dependents'


const props = defineProps({
 employmentDependent:{
   type: Object as PropType<EmploymentDependent>,
   required: true
 },
})

const emits = defineEmits(['showSpiner'])

const form = ref<Form>(new Form({
   as_emergency_contact:''
}))

function covenrtValue(value:any){
  if(value === null){
    return '--'
  }else if(value === '--'){
    return null
  }else if(typeof value !== 'string'){
    return value === 1 ? 'Yes' : 'No'
  }else{
    return value === 'Yes' ? 1 : 0
  }
}

function updateEmploymentDependent(value:any) {
  if(value.for === 'as_emergency_contact'){
    emits('showSpiner', true)
    form.value.as_emergency_contact = covenrtValue(value.value)
    employmentDependentStore().patch(props.employmentDependent?.employment_dependent_id, form.value).then(() => {
      emits('showSpiner', false)
    })
  }
}


onMounted(async () => {
    form.value.fill(props.employmentDependent)
})
</script>