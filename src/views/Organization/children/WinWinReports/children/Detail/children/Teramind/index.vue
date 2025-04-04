<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">Teramind Activity</div>
    </div>

    <div class="relative grow">
      <PerfectScrollbar class="w-full h-full p-3" :class="{ '!absolute': !isExport }">
        <div>
          <Teramind :actionable-id="winWinReport.win_win_report_id" :actionable-type="Model.WinWinReport"
            :actionable-data="winWinReport" />
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// common components
import Teramind from '@/components/atomic-design/organisms/Macros/Teramind/index.vue'
import Model from '@/enum/modules/Model';

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  isExport: {
    type: Boolean
  },
})

</script>
