<template>
    <div class="mx-auto w-full px-[150px]" id="profile">
      <div class="w-full flex justify-center">
          <!-- personal information-->
          <UserAvatarEditor :user="current_member" v-if="current_member" /> 
      </div>
      <!-- personal information-->
      <PersonalInformation :profile="current_member?.profile" />             
      <div class="mt-8">
           <!-- contact information -->
           <ContactInformation/>
      </div>   
      <div class="mt-8">
           <!-- contact information -->
           <AddressInformation/>
      </div>  
         <!-- personality assessment -->
         <div class="mb-4 pb-4 text-sm">
        <p class="text-gray-800" style="font-size: 15px">
            Personality Assessment
        </p>

        <div class="flex items-center mb-4">

        </div>
        </div>


        <!-- Personal Mission Statement -->
        <div class="position-relative text-sm mb-6">
        <label class="text-gray-600 mb-10">Personal Mission Statement</label>

          <Textarea :modelValue="''" :placeholder="'--'"  class="p-1 mt-2 custom-style" ></Textarea>
       

    </div>
       <!-- Personal Goals -->
       <PersonalGoalsList />
       
  </div>
</template>
<script setup lang="ts">

// common components
import PersonalInformation from './components/PersonalInformation/index.vue';

import UserAvatarEditor from './components/AvatarEditor.vue';
import ContactInformation from './components/ContactInformation.vue';
import AddressInformation from './components/AddressInformation.vue';
import PersonalGoalsList from './components/PersonalGoalsList.vue';
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

defineProps({
    current_member:{
        type: Object,
        default: null
    }
})

</script>
<style scoped>
.custom-style{
    background-color: transparent;
    border: none;
}
.custom-style:hover{
    background-color: ghostwhite;
}
.custom-style:focus{
    border-color: #007bff; /* Change the border color when in focus */
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>
  
