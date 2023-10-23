
<template>
  <label class="mb-1 text-gray-600">Client List Linked</label>
  <SearchSelect 
      ref="selectSearch" 
      :placeholder="'Select to add to the Client'" 
      :input-class="'h-[40px]'" :inputWidth="'w-[222px]'" 
      :query="query" :store="organizationStore()" 
      :display-text="displayText" :inputValue="'name'"
      @removeItem="deleteClient" :for="'client_list'" 
      @setSelectedItem="updateSelected" 
      :expected-value="'organization_id'" 
      :initial-value="false" 
      :hidden-entries="current_member?.organizations"  
      :disabled="enableDisabled"/>
  <div class="w-[220px] mt-5 h-[150px]">
    <Textarea 
      v-model="listOfClients" 
      :placeholder="'--'"  
      class="p-1 custom-style bg-white disabled:bg-[#E8E9EE]"   
      :disabled="true" />
  </div>
</template>
  <script setup lang="ts">
  //npm
  import {computed, ref, type PropType, onMounted} from 'vue'
  import Swal from 'sweetalert2';
  
  import { organizationStore } from '@/stores/organization/organization'
  
  //related components
  import SearchSelect from '../../../../../../../components/SearchSelect.vue'
  
  // atoms
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles';

//type
import type { User } from '@/types/User/User';

//use
import usePermission from "@/composables/usePermission"

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

  const query = computed(() => {
    return { not_filtered_to_auth: true }
  })
  
  const selectSearch = ref()
  
  const displayText = ref(['name'])

  const listOfClients= computed(() => {
    let lists = ''
    Object.keys(props.current_member?.organizations).map((key) => {
      if (props.current_member?.organizations[key].pivot.status == "active") {
          lists += parseInt(key) === props.current_member?.organizations.length-1 ? "\n" + props.current_member?.organizations[key].name :props.current_member?.organizations[key].name;
        } else{
          lists += ''
        }
      });
      return lists
  })

    
  const enableDisabled = computed(() => {
    return props.current_member?.current_organization_user?.status == 'deactivated' ? true
                : listOfClients.value.length > 1 ? true : usePermission().hasPermission('Team Members.update-all') ? false
                : true
  })

  const form = ref<Form>(new Form({
    organization_id:'',
    email:''
}))

  function deleteClient(value){
    if(value.for === 'client_list'){
      Swal.fire({
            title: `Unassign Results Coach`,
            text: "Are you sure?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: '#df4740',
          cancelButtonColor: '#e8e8e8',
          confirmButtonText: 'Confirm',
          cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
          customClass: {
              actions: 'my-actions',
              cancelButton: 'order-1 right-gap',
              confirmButton: 'order-2',
          }
    }).then((result) => {
      if(result.isConfirmed){
        selectSearch.value.removeSuccess()
      
      }
    })
    }
 
  }

  function updateSelected(value){
    if(value.for === 'client_list'){
      Swal.fire({
          title: `Add (Chim) Cherry's account to Active Foot Clinic client.`,
          text: "Are you sure about this?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: '#df4740',
          cancelButtonColor: '#e8e8e8',
          confirmButtonText: 'Confirm',
          cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
          customClass: {
              actions: 'my-actions',
              cancelButton: 'order-1 right-gap',
              confirmButton: 'order-2',
          }
    }).then((result) => {
      if(result.isConfirmed){
            selectSearch.value.removeSuccess()
            if(value.for === 'client_list'){
              form.value.organization_id = value.value
              employmentProfileStore().addOrganizationToUser(props.current_member?.user_id, form.value)
            }
      }
    })
    }
 
  }

  onMounted(async () => {
    form.value.fill(props.current_member)
})

  </script>  
  <style lang="scss">
  
  .my-actions { margin-right: 25px; }
  .order-1 { order: 1; }
  .order-2 { order: 2; }
  
  </style>