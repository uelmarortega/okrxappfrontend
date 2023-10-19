<template>
    <div class="w-full">
        <div class="w-full flex mb-4 mt-4">
            <div class="w-1/2 position-relative">
                <ClientEmail :employment-profile="employmentProfile"/>
            </div>
            <div class="w-1/2 position-relative">
                <ClientName  :employment-profile="employmentProfile"/>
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