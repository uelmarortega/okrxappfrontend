<template>
    <OkrxDisplays
        :okrxDisplayableId="huddle.huddle_id"
        okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Team"
      />
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';

//types
import type { Huddle } from '@/types/Huddle/Huddle';
// common components
import OkrxDisplays from './components/OkrxDisplays/index.vue'
// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'


defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})



</script>