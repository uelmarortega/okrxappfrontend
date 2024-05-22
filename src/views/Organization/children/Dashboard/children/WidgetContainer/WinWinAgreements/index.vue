<template>
  <div>
    <Accordion title="WIN:WIN Agreements">
      <div class="space-y-2 bg-white rounded">
        <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport" class="py-4" />
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, onMounted, computed } from 'vue';

//type
import type { User } from '@/types/User/User'

// store
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import Accordion from '../components/Accordion.vue'

// relative components
import WinWinAgreements from './components/WinWinAgreements.vue'


const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})


const nextWinWinReport = computed(() => {
  return winWinReportStore().entries.filter((i) => i.user_id == props.current_member.user_id)[0]
})

onMounted(() => {
  winWinReportStore().get({
    params: {
      user_id: props.current_member.user_id,
      status: 'on-schedule',
      eager_loads: ['schedule', 'facilitator.profile'],
      not_paginated: true,
    }
  })
})


</script>