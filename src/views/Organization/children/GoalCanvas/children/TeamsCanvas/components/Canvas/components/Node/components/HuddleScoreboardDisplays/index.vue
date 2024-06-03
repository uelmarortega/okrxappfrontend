<template>
    <OkrxDisplays v-if="!isSelectedYearAndQuarter"
        :okrxDisplayableId="huddle.huddle_id"
        okrxDisplayableType="huddle"
        :okrxDisplayType="OkrxDisplayType.Team"
      />
      <Okrxs v-else
      :okrxableId="huddle.huddle_id"
       okrxableType="huddle"
      />
</template>
<script setup lang="ts">
//npm
import { type PropType, computed } from 'vue';
//types
import type { Huddle } from '@/types/Huddle/Huddle';
// common components
import OkrxDisplays from './components/OkrxDisplays/index.vue'
import Okrxs from './components/Okrxs/index.vue'
// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})

const isSelectedYearAndQuarter = computed(() => {
    return goalCanvasStore().selectedYear !== null && goalCanvasStore().selectedQuarter !== null
})


</script>