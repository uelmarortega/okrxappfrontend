<template>
      <div class="w-full flex justify-center border-b-[1px]">
        <div class="flex-col w-full" v-if="profile">
            <p class="text-gray-800 mb-4 text-[15px]">Personal</p>
            <div class="pb-4 border-bottom text-sm w-full" >
                <div class="w-full flex" >
                    <FirtName :profile="profile" />
                    <MiddleName :profile="profile" />
                    <LastName  :profile="profile"  />
                    <NameExt  :profile="profile"  />
                </div>
            </div>
            <div class="pb-4 border-bottom text-sm w-full flex flex-row h-[75px]">
                <div class="w-[50%]">
                    <Birthday :profile="profile"/>
                </div>
                <div class="w-[50%]">
                    <Gender :profile="profile"/>
                </div>
            </div>
            <div class="mb-4 pb-4 border-bottom text-sm w-full flex flex-row">
                <div class="w-[50%]">
                    <CivilStatus :profile="profile"/>
                </div>
                <div class="w-50">
                    <Citizenship :profile="profile" />
                </div>
            </div>
            <div class="mb-4 pb-4 border-bottom text-sm w-full">
                <div class="w-[150px]">
                    <BloodType :profile="profile"/>
                </div>
            </div>
        </div>
      </div>
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';

//type
import type { Profile } from '@/types/Profile/Profile'

//related component
import FirtName from '../PersonalInformation/components/FirstName.vue'
import MiddleName from '../PersonalInformation/components/MiddleName.vue'
import LastName from '../PersonalInformation/components/LastName.vue'
import NameExt from '../PersonalInformation/components/NameExt.vue'
import Birthday from '../PersonalInformation/components/Birthday.vue'
import Gender from '../PersonalInformation/components/Gender.vue'
import CivilStatus from '../PersonalInformation/components/CivilStatus.vue'
import Citizenship from '../PersonalInformation/components/Citizenship.vue'
import BloodType from '../PersonalInformation/components/BloodType.vue'


defineProps({
    profile:{
        type: Object as PropType<Profile>,
        default: null
    }
})




</script>