<template>
  <div>
    <Accordion title="WIN:WIN Agreements">
      <div class="space-y-2 bg-white rounded dark:bg-black-700" :class="{ 'pb-4': !nextWinWinReport }">
        <div class="p-3" v-if="isLoading">
          <LoaderPlaceholder />
        </div>
        <div v-else>
          <WinWinAgreements v-if="nextWinWinReport" :next-win-win-report="nextWinWinReport"
            :current_member="current_member" class="py-4" />
          <div v-else class="bg-[#ffe7e6] text-white rounded-md p-4 mt-3 dark:text-black-400 dark:bg-black-700">
            <div class="flex">
              <h6 class="text-base text-danger">No upcoming WIN:WIN Agreements</h6>
            </div>
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue';

//type
import type { User } from '@/types/User/User'

// store
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import WinWinAgreements from './components/WinWinAgreements.vue'
import Accordion from '../../Accordion.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const isLoading = ref(false)
const nextWinWinReport = ref(null)

onMounted(() => {
  isLoading.value = true
  winWinReportStore().get({
    params: {
      user_id: props.current_member.user_id,
      status: 'on-schedule',
      eager_loads: ['schedule', 'facilitator.profile'],
      not_paginated: true,
      order_by: 'review_date',
      order_direction: 'desc',
      per_page: 1,
    }
  }).then((data) => {
    nextWinWinReport.value = data.data[0]
    isLoading.value = false
  })
})


</script>