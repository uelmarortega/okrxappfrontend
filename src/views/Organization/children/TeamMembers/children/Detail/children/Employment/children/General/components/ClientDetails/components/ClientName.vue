<template>
    <label class="mb-1 text-gray-600">Client Name</label>
   <SearchSelect 
    ref="selectSearch" 
    :placeholder="'Select Client'" 
    :input-class="'h-11'" 
    :inputWidth="'w-[222px]'" 
    :query="query" 
    :store="organizationStore()" 
    :display-text="displayText" 
    :inputValue="'name'" 
    @removeItem="deleteClientName" 
    :for="'client_name'" 
    @setSelectedItem="updateSelected" 
    :initial-value="employmentDetail?.client" 
    :expected-value="'organization_id'" 
    :open-options="openOptions"  
    :read-only-enable="!usePermission().hasPermission('Team Members.update-all')"/>
</template>
<script setup lang="ts">
//npm
import {computed, ref, type PropType, onMounted} from 'vue'

import { organizationStore } from '@/stores/organization/organization'

//related components
import SearchSelect from '../../../../../../../components/SearchSelect.vue'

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

const query = computed(() => {
  return { not_filtered_to_auth: true }
})

const openOptions = computed(() => {
   return props.employmentDetail.client_id !== null
})

const form = ref<Form>(new Form({
    client_id:''
}))

const selectSearch = ref()

const displayText = ref(['name'])

function deleteClientName(value){
  if(value.for === 'client_name'){
        selectSearch.value.removeSuccess()
        form.value.client_id = null
        employmentDetailsStore().patch(props.employmentDetail?.employment_detail_id, form.value)
  }
}

function updateSelected(value){
  if(value.for === 'client_name'){
        form.value.client_id = value.value
        employmentDetailsStore().patch(props.employmentDetail?.employment_detail_id, form.value)
  }
}

onMounted(async () => {
    form.value.fill(props.employmentDetail)
})
</script>  
<style lang="scss">
.my-actions { margin-right: 25px; }
.order-1 { order: 1; }
.order-2 { order: 2; }
</style>