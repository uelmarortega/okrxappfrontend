<template>
    <div class="w-full py-[50px] px-[155px]">
        <p class="mb-4 font-semibold text-[15px]">WIN:WIN Agreements</p>
        <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport"/>
        <PreviousWinWinSchedule />
    </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//related components
import WinWinAgreements from './components/WinWinAgreements.vue'
import PreviousWinWinSchedule from './components/PreviousWinWinSchedule.vue'

//store
import { authStore } from '@/stores/auth'

const nextWinWinReport = ref(
    {id:1, name:'Angel',status:'completed', review_date: '2022-08-15', facilitator:authStore().user, start_time:'04:00:00'})

</script>
