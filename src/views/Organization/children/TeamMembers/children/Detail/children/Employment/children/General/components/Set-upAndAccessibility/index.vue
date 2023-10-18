<template>
    <div class="w-1/2 position-relative" v-if="employmentDetail">
        <TShirtSizes :employment-detail="employmentDetail"/>
    </div>
</template>
<script setup lang="ts">
//npm
import {type PropType} from 'vue';

//related components
import TShirtSizes from './components/T-ShirtSizes.vue';

//type
import type { EmploymentDetail } from '@/types/Employment/EmploymentDetail'

defineProps({
  employmentDetail:{
    type: Object as PropType<EmploymentDetail>,
    required: true
  },
})
</script>
