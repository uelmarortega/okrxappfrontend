<template>
  <div>
    <Accordion title="WIN:WIN Agreements">
      <div class="space-y-2 bg-white rounded" :class="{ 'pb-4': !nextWinWinReport }">
        <div class="p-3" v-if="isLoading">
          <LoaderPlaceholder />
        </div>
        <div v-else>
          <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport" class="py-4" />
          <div v-else class="bg-[#ffe7e6] text-white rounded-md p-4 mt-3">
            <div class="flex">
              <h6 class="text-md font-semibold text-danger">No upcoming WIN:WIN Agreements</h6>
            </div>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed } from 'vue';

//type
import type { User } from '@/types/User/User'

// store
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import Accordion from '../components/Accordion.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import WinWinAgreements from './components/WinWinAgreements.vue'


const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const isLoading = ref(false)

const nextWinWinReport = computed(() => {
  const sortedEntries = winWinReportStore().entries.sort((a, b) => {
    const dateA: any = new Date(a.schedule.start_date);
    const dateB: any = new Date(b.schedule.start_date);
    return dateA - dateB;
  });

  const userEntries = sortedEntries.filter(i => i.user_id === props.current_member.user_id);

  return userEntries[0]; // or userEntries[0] if you want the first entry for the user
});

onMounted(() => {
  isLoading.value = true
  winWinReportStore().get({
    params: {
      user_id: props.current_member.user_id,
      status: 'on-schedule',
      eager_loads: ['schedule', 'facilitator.profile'],
      not_paginated: true,
    }
  }).then(() => {
    isLoading.value = false
  })
})


</script>