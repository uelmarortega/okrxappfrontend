<template>
    <div class="w-1/2 position-relative" v-if="employmentProfile">
        <TShirtSizes :employment-profile="employmentProfile"/>
    </div>
</template>
<script setup lang="ts">
//npm
import {type PropType} from 'vue';

//related components
import TShirtSizes from './components/T-ShirtSizes.vue';

//type
import type { EmploymentProfile } from '@/types/Employment/EmploymentProfile'

defineProps({
  employmentProfile:{
    type: Object as PropType<EmploymentProfile>,
    required: true
  },
})
</script>
