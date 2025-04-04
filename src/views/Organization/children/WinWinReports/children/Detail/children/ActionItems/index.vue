<template>
  <div class="w-full h-full bg-white rounded border flex flex-col dark:bg-black-700 dark:border-gray-600" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 flex dark:border-b-gray-600">
      <div class="font-semibold text-lg dark:text-white">Call to Action</div>
    </div>
    <div class="relative grow">
      <div class="text-sm p-3 dark:text-black-400 ">
        Checklist of action items to be included in achieving the next goal/objective.
      </div>
      <div class="grow relative">
        <PerfectScrollbar class="!absolute w-full h-[50vh]">
          <ActionItems :actionable-id="winWinReport.win_win_report_id" :actionable-type="Model.WinWinReport"
          :type="ActionItemType.textarea" />
        </PerfectScrollbar>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// common components
import ActionItems from '@/components/atomic-design/organisms/Macros/ActionItems/index.vue'
import Model from '@/enum/modules/Model';
import ActionItemType from '@/enum/modules/macro/ActionItemType';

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