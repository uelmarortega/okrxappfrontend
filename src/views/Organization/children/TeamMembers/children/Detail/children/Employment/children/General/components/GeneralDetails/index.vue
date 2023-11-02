<template>
<div class="w-full" v-if="employmentProfile" >
    <div class="w-full flex mb-4 mt-6"  >
        <div class="w-1/2 position-relative">
            <WorkLocations :employment-profile="employmentProfile"/>
        </div>
        <div class="w-1/2 position-relative" >
            <HireDate  :employment-profile="employmentProfile" /> 
        </div>
    </div>
    <div class="w-full flex mb-4  mt-[25px]">
        <div class="w-1/2 position-relative">
            <EmploymentStatus  :employment-profile="employmentProfile" />
        </div>
        <div class="w-1/2 position-relative">
            <EmploymentCategory :employment-profile="employmentProfile" /> 
        </div>
    </div>
    <div class="w-full flex mb-4  mt-[25px]" >
        <div class="w-1/2 position-relative">
            <ShiftSchedule  :employment-profile="employmentProfile" />
        </div>
        <div class="w-1/2 position-relative">
            <LeadershipCoach :employment-profile="employmentProfile" /> 
        </div>
    </div>
    <div class="w-full flex mb-4 mt-[25px]">
        <div class="flex flex-col w-1/2 position-relative">
            <WorkEmail  :employment-profile="employmentProfile" />
            <Department  :employment-profile="employmentProfile" />
            <Position :profile="current_member?.profile" v-if="current_member?.profile"/>
        </div>
        <div class="w-1/2 position-relative" >
            <ClientListLinked :current_member="current_member" v-if="current_member" /> 
        </div>
    </div>
</div> 
</template>
<script setup lang="ts">
//npm
import { type PropType} from 'vue';

//related components
import WorkLocations from './components/WorkLocations.vue';
import HireDate from './components/HireDate.vue';
import EmploymentStatus from './components/EmploymentStatus.vue';
import EmploymentCategory from './components/EmploymentCategory.vue'
import ShiftSchedule from './components/ShiftSchedule.vue';
import LeadershipCoach from './components/LeadershipCoach.vue';
import WorkEmail from './components/WorkEmail.vue';
import Department from './components/Department.vue';
import Position from './components/Position.vue';
import ClientListLinked from './components/ClientListLinked.vue'


//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile';
import type { User } from '@/types/User/User';


defineProps({
    employmentProfile:{
    type: Object as PropType<EmploymentProfile>,
    default: null
    },
    current_member:{
        type: Object as PropType<User>,
        default: null
    }
})


</script>