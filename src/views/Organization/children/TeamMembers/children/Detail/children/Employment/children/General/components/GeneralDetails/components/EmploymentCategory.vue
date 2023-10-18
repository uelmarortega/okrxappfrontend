<template>
  <label class="mb-1 text-gray-600">Employment Category</label>
  <div class="flex flex-row">
    <div class="flex items-center relative" v-if="form.busy">
      <spinner class="absolute left-[-21px] bottom-2"/>
    </div>
    <FormSelect 
      :size="'sm'" 
      class="w-[200px]" 
      :options="useMemberUtility().employmentCategories"
      :widthSize="'w-[200px] px-[2px]'" 
      :style="2" :model-value="initialValue(form.employment_category)" 
      :for="'employment_category'" 
      @update:modelValueFormSelect="updateEmploymentDetails" 
      :disabled="!usePermission().hasPermission('Team Members.update-all')"/>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted, type PropType} from 'vue';
import { Spinner } from 'flowbite-vue';

//related components
import FormSelect from '../../../../../../../components/FormSelect.vue';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//type
import type { EmploymentDetail } from '@/types/Employment/EmploymentDetail'

//store
import { employmentDetailsStore } from '@/stores/employment/employment_details'

//use
import usePermission from "@/composables/usePermission"

const props = defineProps({
  employmentDetail:{
    type: Object as PropType<EmploymentDetail>,
    required: true
  },
})

const form = ref<Form>(new Form({
  employment_category:null
}))


function initialValue(value:any){
  if(!value){
    return '--'
  }else{
    return value
  }
}

function updateEmploymentDetails(value:any) {
  if(value.for === 'employment_category'){
    form.value.employment_category = value.value
    employmentDetailsStore().patch(props.employmentDetail?.employment_detail_id, form.value)
  }
 
}


onMounted(async () => {
    form.value.fill(props.employmentDetail)
})
</script>
