<template>
    <table ref="table" >
    <tbody class="border-t-none">
      <tr
        class="border-b"
      >
      <td class="px-3 py-3 border-l border-r text-base">
            <FormInput 
                class="mt-1 w-[225px]" 
                :form="form" :field="'full_name'" 
                :placeholder="'--'" 
                :noBorder="true" 
                :noPadding="true"/>
        </td>
        <td class="px-4 py-4 border-l border-r text-base w-[149px]" >
            <FormSelect 
            :size="'sm'" 
            :options="useMemberUtility().relationshipOptions"
            :widthSize="'w-[250px] px-[2px]'" 
            :style="2" 
            :model-value="initialValue(form.relationship)" 
            :for="'add_relationship'"
            @update:modelValueFormSelect="updateAddDependentForm" />
        </td>
        <td class="px-4 py-4 border-l border-r text-base w-[229px]"  >
            <FormInput 
            class="mt-1 w-[170px]" 
            :form="form" :field="'contact_no'" 
            :placeholder="'--'" 
            :noBorder="true" 
            :noPadding="true"
            :type="'number'"/>
        </td>
        <td class="px-4 py-4 border-l border-r text-base w-[226px]"  >
            <FormSelect 
            :size="'sm'" 
            :options="useMemberUtility().emergencyContactOptions"
            :widthSize="'w-[180px] px-[2px]'" 
            :style="2" 
            :model-value="covenrtValue(form.as_emergency_contact)" 
            :for="'as_emergency_contact'"
            @update:modelValueFormSelect="updateAddDependentForm"/>
        </td>
        <div
          class="relative"
        >
          <div class="flex absolute items-center justify-center w-[180px] top-2 h-10">
            <button type="button" class="text-white mt-3 bg-[#1560F6] rounded-md py-[1px] px-[10px] disabled:opacity-75" @click="addDependent" :disabled="allowAdd">
              <Fa :icon="['fal', 'plus']" class="w-[7px]" /><span class="text-[12px]"> Add Dependent</span> 
            </button>
            <button
              class="bg-[#fc7285]  hover:bg-[#ff1b3a] w-[25px] h-[25px] rounded-full ml-1 mt-3 "
              @click="cancel()"
            >
              <Fa :icon="['fal', 'xmark']" class="text-white" />
            </button>
          </div>
        </div>
      </tr>
    </tbody>
  </table>
</template>
<script setup lang="ts">
//npm
import { onMounted, ref, watch,nextTick } from 'vue';
import { useRoute } from 'vue-router'

// atom components
import Table from '@/components/atomic-design/atoms/Table.vue'

//related components
import FormInput from '../../../../../components/FormInput.vue';
import FormSelect from '../../../../../components/FormSelect.vue';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//store 
import { employmentDependentStore } from '@/stores/employment/employment_dependents';


const emits = defineEmits(['closeAddForm','showSpiner', 'updateAdded'])

const allowAdd = ref(true)

//route
const route = useRoute()

const form = ref<Form>(new Form({
    full_name:'',
    relationship:null,
    contact_number:'',
    as_emergency_contact:null,
    user_id:null
}))

function initialValue(value:any){
  if(!value){
    return '--'
  }else{
    return value[0].toUpperCase() + value.slice(1)
  }
}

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

function cancel(){
    emits('closeAddForm')
}


function addDependent(){
  emits('showSpiner', true)
  employmentDependentStore().post(form.value) 
  emits('showSpiner', false)
  form.value.reset()
  emits('updateAdded')
  cancel()
}

function updateAddDependentForm(value:any){
    if(value.for === 'add_relationship'){
    form.value.relationship = value.value.toLowerCase()
  }
  if(value.for === 'as_emergency_contact'){
    form.value.as_emergency_contact = covenrtValue(value.value)
  }
}

watch(() => form.value.full_name, (newValue) => {
    allowAdd.value = newValue.length === 0
})


onMounted(async() => {
   form.value.user_id = route.params.member_id
})
</script>