<template>
  <div>
    <div class="content w-1/2 mx-auto text-left">
      <div class="flex flex-wrap">
        <div class="mb-3 w-full md:w-1/2 pr-3">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Leader</label>
          <ParticipantItem :winWinReport="winWinReport" :user="leader" class="mt-3" />
        </div>
        <div class="mb-3 w-full md:w-1/2 pl-3">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Team Member</label>
          <ParticipantItem :winWinReport="winWinReport" :user="member" class="mt-3" />
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { User } from '@/types/User/User';

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { userStore } from '@/stores/user';
import { authStore } from '@/stores/auth'

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

const emits = defineEmits(['storeSession', 'updateSession'])
const member = computed(() => userStore().entries.find((user) => user.user_id === props.winWinReport.user_id))
const leader = computed(() => userStore().entries.find((user) => user.user_id === props.winWinReport.facilitator_id))



</script>