<template>
    <div class="w-full py-[50px] px-[155px]">
        <p class="mb-4 font-semibold text-[15px]">WIN:WIN Agreements</p>
        <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport"/>
        <PreviousWinWinSchedule :current_member="current_member"/>
    </div>
</template>
<script setup lang="ts">
//npm
import {type PropType, onMounted, computed } from 'vue';

//related components
import WinWinAgreements from './components/WinWinAgreements.vue'
import PreviousWinWinSchedule from './components/PreviousWinWinSchedule.vue'

//store
import { winWinReportStore } from '@/stores/win_win/win_win_report';

//type
import type { User } from '@/types/User/User'


const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const nextWinWinReport = computed(() => {
    return  winWinReportStore().entries.filter((i) => i.user_id == props.current_member.user_id)[0]
}) 

onMounted(() => {
    winWinReportStore().get({
    params: {
      user_id: props.current_member.user_id,
      status:'on-schedule',
      eager_loads: ['schedule','facilitator.profile'],
      not_paginated: true,
    }
  })
})


</script>
