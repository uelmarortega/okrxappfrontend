<template>
    <FormInput
      class="mt-1 w-[50px]"
      :form="form"
      :field="'approved'"
      :placeholder="'--'"
      :noBorder="true"
      :noPadding="true"
      :type="'number'"
      @change="updateEmploymentLeave"
    />
  </template>
  <script setup lang="ts">
  //npm
  import { ref, type PropType, onMounted } from 'vue'
  
  //related component
  import FormInput from '../../../../../../../components/FormInput.vue'
  
//type
import type { EmploymentLeave } from '@/types/Employment/EmploymentLeave'
//store
import { employmentLeaveStore } from '@/stores/employment/employment_leaves'


  
  const props = defineProps({
    employmentLeave: {
      type: Object as PropType<EmploymentLeave>,
      required: true
    }
  })
  
  const emits = defineEmits(['showSpiner'])
  const form = ref<Form>(
    new Form({
        approved: ''
    })
  )

  function updateEmploymentLeave(){
    emits('showSpiner', true)
    employmentLeaveStore().patch(props.employmentLeave?.employment_leave_id,form.value).then(()=>{
        emits('showSpiner', false)
    })
  }

  onMounted(async () => {
    form.value.fill(props.employmentLeave)
  })
  </script>
  