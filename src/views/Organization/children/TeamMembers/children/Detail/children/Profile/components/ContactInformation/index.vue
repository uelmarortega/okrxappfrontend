<template>
    <div class="mt-8">
        <div class="mb-4 border-b-[1px] text-sm"  v-if="current_member"> 
         <p class="text-gray-800 mb-4" style="font-size: 15px">Contact Information</p>
         <div class="w-full flex b-3">
            <WorkEmailAddress :current_member="current_member"/>
            <PersonalEmailAddress :profile="current_member?.profile"/>
         </div>
         <div class="w-full flex mb-3">
            <MobileNumber :profile="current_member?.profile" />
            <PhoneNumber :profile="current_member?.profile" />
         </div>
        </div>
          
    </div>   
</template>
<script setup lang="ts">
//relative component
import WorkEmailAddress from './components/WorkEmailAddress.vue';
import PersonalEmailAddress from './components/PersonalEmailAddress';
import MobileNumber from './components/MobileNumber.vue';
import PhoneNumber from './components/PhoneNumber.vue';

defineProps({
    current_member:{
        type: Object,
        default: null
    }
})

</script>