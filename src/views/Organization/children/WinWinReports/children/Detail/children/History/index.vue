<template>
  <div class="w-full h-full bg-white rounded border flex flex-col" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3">
      <div class="font-semibold text-lg">WIN:WIN Agreements History</div>
    </div>

    <div class="relative grow">
      <PerfectScrollbar class="w-full h-full p-3" :class="{ '!absolute': !isExport }">
        <UpComingWinWinAgreements v-if="user" :user="user" />
        <PreviewWinWinAgreements v-if="user" :user="user" />
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// relative components
import PreviewWinWinAgreements from './components/PreviewWinWinAgreements.vue';
import UpComingWinWinAgreements from './components/UpComingWinWinAgreements.vue'
import { userStore } from '@/stores/user';


const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.winWinReport.user_id))
</script>