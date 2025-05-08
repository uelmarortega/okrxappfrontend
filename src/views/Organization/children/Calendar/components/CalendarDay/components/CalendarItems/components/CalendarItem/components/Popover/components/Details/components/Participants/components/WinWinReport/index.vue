<template>
  <div>
    <div class="mb-3" v-if="facilitator">
      <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
        Facilitator
      </div>
      <Participant :user="facilitator" />
    </div>
    <div v-if="member">
      <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
        Member
      </div>
      <Participant :user="member" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { userStore } from '@/stores/user';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// relative components
import Participant from './components/Participant.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})

// computed
const winWinReport = computed(() => winWinReportStore().entries.find(i => i.win_win_report_id === props.schedule.scheduleable_id))
const facilitator = computed(() => userStore().entries.find(i => i.user_id === winWinReport.value?.facilitator_id))
const member = computed(() => userStore().entries.find(i => i.user_id === winWinReport.value?.user_id))
</script>