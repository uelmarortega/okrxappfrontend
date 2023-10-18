<template>
  <div class="mb-3">
    <label class="mb-1 text-gray-600">Client Email</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2"/>
      </div>
     <FormInput 
      class="mt-1 w-[200px]" 
      :form="form" :field="'client_email'" 
      :placeholder="'--'"
      :noBorder="true" 
      :noPadding="true" 
      @change="updateEmploymentDetails"  
      :readonly="!usePermission().hasPermission('Team Members.update-all')"/>
    </div>
  </div>   
</template>
<script setup lang="ts">
//npm
import { type PropType,onMounted, ref} from 'vue';
import { Spinner } from 'flowbite-vue';

//related components
import FormInput from '../../../../../../../components/FormInput.vue'

//type
import type { EmploymentDetail } from '@/types/Employment/EmploymentDetail';

//store
import { employmentDetailsStore } from '@/stores/employment/employment_details'

//use
import usePermission from "@/composables/usePermission"

const props = defineProps({
    employmentDetail:{
    type: Object as PropType<EmploymentDetail>,
    default: null
    },
})

const form = ref<Form>(new Form({
    client_email:''
}))

function updateEmploymentDetails() {
  employmentDetailsStore().patch(props.employmentDetail?.employment_detail_id, form.value)
}

onMounted(async () => {
    form.value.fill(props.employmentDetail)
})

</script>