<template>
    <Okrxs
        :okrxableId="huddle.huddle_id"
        :okrxableType="'huddle'"
      />
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';

//types
import type { Huddle } from '@/types/Huddle/Huddle';
// common components
import Okrxs from './components/Okrxs/index.vue'


defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})



</script>