<template>
    <div class="mx-auto w-full px-[150px]" id="profile">
      <div class="w-full flex justify-center">
          <!-- personal information-->
          <UserAvatarEditor :user="current_member" v-if="current_member" /> 
      </div>
      <!-- personal information-->
      <PersonalInformation :profile="current_member?.profile" />
          <!-- contact information -->   
      <ContactInformation :current_member="current_member"/>      
        <!-- address information -->    
      <AddressInformation :profile="current_member?.profile"  v-if="current_member?.profile" />

         <!-- personality assessment -->
      <PersonalityAssessment :personalMissionStatement="personalMissionStatement"/>


       <!-- Personal Goals -->
       <PersonalGoalsList />
       
  </div>
</template>
<script setup lang="ts">
//npm 
import {ref} from 'vue';

// relative components
import PersonalInformation from './children/PersonalInformation/index.vue';
import ContactInformation from './children/ContactInformation/index.vue';
import AddressInformation from './children/AddressInformation/index.vue';
import PersonalityAssessment from './children/PeronsalityAssessment/index.vue'
import PersonalGoalsList from './children/PersonalGoals/index.vue';

import UserAvatarEditor from './../../components/AvatarEditor.vue';

const props = defineProps({
    current_member:{
        type: Object,
        default: null
    }
})

const personalMissionStatement = ref({
    user_id:props.current_member?.user_id,
    mission_statement_id:1,
    mission_statement:""
})

</script>

  
