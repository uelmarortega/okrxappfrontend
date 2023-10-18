<template>
    <div class="w-full">
        <div class="w-full flex mb-4 mt-4">
            <div class="w-1/2 position-relative">
                <ClientEmail :employment-detail="employmentDetail"/>
            </div>
            <div class="w-1/2 position-relative">
                <ClientName  :employment-detail="employmentDetail"/>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType} from 'vue';

//related components
import ClientEmail from './components/ClientEmail.vue';
import ClientName from './components/ClientName.vue'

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