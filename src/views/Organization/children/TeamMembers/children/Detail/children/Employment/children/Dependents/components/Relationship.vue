<template>
    <FormSelect 
      :size="'sm'" 
      :options="useMemberUtility().relationshipOptions"
      :widthSize="'min-w-[180px] px-[2px]'" 
      :style="2" 
      :model-value="initialValue(form.relationship)" 
      :for="'relationship'"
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
   relationship:''
}))

function initialValue(value:any){
  if(!value){
    return '--'
  }else{
    return value[0].toUpperCase() + value.slice(1)
  }
}

function updateEmploymentDependent(value:any) {
  if(value.for === 'relationship'){
    emits('showSpiner', true)
    form.value.relationship = value.value.toLowerCase() === '--' ? null : value.value.toLowerCase() 
    employmentDependentStore().patch(props.employmentDependent?.employment_dependent_id, form.value).then(() => {
      emits('showSpiner', false)
    })
  }
}

onMounted(async () => {
    form.value.fill(props.employmentDependent)
})
</script>