<template>
    <div class="mb-2 pb-4 text-sm">
        <p class="text-gray-800" style="font-size: 15px">
            Personality Assessment
        </p>

        <div class="flex items-center mt-4 mb-4">
            <div class="pb-4 text-sm w-full flex flex-row h-[75px]">
                <BirdProfiles :birdProfile="current_member?.bird_profile" :userId="current_member?.user_id"/>
                <LoveLanguage :loveLanguage="current_member?.love_language"  :userId="current_member?.user_id"/>
            </div>
        </div>
          <!-- Personal Mission Statement -->
        <PersonalMissionStatement :personal_mission_statement="personalMissionStatement"/>
    </div>
</template>
<script setup lang="ts">
//npm 
import { type PropType } from 'vue';
//related component
import PersonalMissionStatement from './components/PersonalMissionStatement.vue'
import LoveLanguage from './components/LoveLanguage/index'
import BirdProfiles from './components/BirdProfile/index'

//type
import type { User } from '@/types/User/User';

defineProps({
    personalMissionStatement:{
        type:Object,
        required:true
    },
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
})





</script>
