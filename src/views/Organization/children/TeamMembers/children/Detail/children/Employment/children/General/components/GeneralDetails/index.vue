<template>
<div class="w-full" v-if="employmentDetail" >
    <div class="w-full flex mb-4 mt-6"  >
        <div class="w-1/2 position-relative">
            <WorkLocations :employment-detail="employmentDetail"/>
        </div>
        <div class="w-1/2 position-relative" >
            <HireDate  :employment-detail="employmentDetail" /> 
        </div>
    </div>
    <div class="w-full flex mb-4  mt-[25px]">
        <div class="w-1/2 position-relative">
            <EmploymentStatus  :employment-detail="employmentDetail" />
        </div>
        <div class="w-1/2 position-relative">
            <EmploymentCategory :employment-detail="employmentDetail" /> 
        </div>
    </div>
    <div class="w-full flex mb-4  mt-[25px]" >
        <div class="w-1/2 position-relative">
            <ShiftSchedule  :employment-detail="employmentDetail" />
        </div>
        <div class="w-1/2 position-relative">
            <LeadershipCoach :employment-detail="employmentDetail" /> 
        </div>
    </div>
    <div class="w-full flex mb-4 mt-[25px]">
        <div class="flex flex-col w-1/2 position-relative">
            <WorkEmail  :employment-detail="employmentDetail" />
            <Department  :employment-detail="employmentDetail" />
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
import type { EmploymentDetail } from '@/types/Employment/EmploymentDetail';
import type { User } from '@/types/User/User';


defineProps({
    employmentDetail:{
    type: Object as PropType<EmploymentDetail>,
    default: null
    },
    current_member:{
        type: Object as PropType<User>,
        default: null
    }
})


</script>