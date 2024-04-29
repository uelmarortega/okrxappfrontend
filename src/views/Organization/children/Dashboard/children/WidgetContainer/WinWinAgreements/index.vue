<template>
  <div>
    <!-- <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport" /> -->
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted } from 'vue';


// store
import { authStore } from '@/stores/auth'
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// relative components
import WinWinAgreements from './components/WinWinAgreement.vue'

const nextWinWinReport = computed(() => winWinReportStore().entries.filter((i: any) => i.user_id == authStore().user?.user_id))

onMounted(() => {
  winWinReportStore().get({
    params: {
      user_id: authStore().user?.user_id,
      status: 'on-schedule',
      eager_loads: ['schedule', 'facilitator.profile'],
      not_paginated: true,
    }
  })
})


</script>