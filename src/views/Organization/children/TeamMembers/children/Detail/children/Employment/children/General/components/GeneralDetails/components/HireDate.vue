<template>
  <div class="relative">
    <label class="mb-1 text-gray-600">Hire Date</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2"/>
      </div>
      <FormInput 
        class="mt-1 w-[250px]" 
        :form="dateHired" 
        :field="'dateHired'" 
        :noBorder="true" 
        :noPadding="true" 
        :placeholder="'--'" 
        :readonly=true
        @click="enableShowDatePicker"/>
    </div>
    <div v-if="showDatePicker" class=" absolute w-[300px]">
    <datepicker 
      class="z-40" 
      calendar-class="hideTopBar !shadow-none !w-full border " 
      @click="updateEmploymentDetails"
      v-model="form.hire_date" 
      :inline="true" />
  </div>
  </div> 
</template>
<script setup lang="ts">
//npm
import Datepicker from 'vuejs3-datepicker';
import { computed, ref, onMounted, type PropType} from 'vue';
import { format } from "date-fns";
import { Spinner } from 'flowbite-vue';

//related components
import FormInput from '../../../../../../../components/FormInput'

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

const showDatePicker = ref(false)

const form = ref<Form>(new Form({
  hire_date: null
}))

const dateHired = computed(() =>{
    return form.value.hire_date ? {dateHired: format(new Date(form.value.hire_date), "dd MMM yyyy")} : {dateHired: null}
})

function enableShowDatePicker (){
    if(usePermission().hasPermission('Team Members.update-all')){
      showDatePicker.value = !showDatePicker.value
    }
}

function updateEmploymentDetails(value) {
    showDatePicker.value = false
    employmentDetailsStore().patch(props.employmentDetail?.employment_detail_id, form.value)
}

onMounted(async () => {
    form.value.fill(props.employmentDetail)
})

</script>

<style>
.hideTopBar .vuejs3-datepicker__calendar-topbar{
   display: none;
}
</style>
