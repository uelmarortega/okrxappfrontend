<template>
  <div class="w-full h-full bg-white rounded border flex flex-col" :class="{ 'absolute': !isExport }">
    <div class="border-b p-3 flex">
      <div class="font-semibold text-lg">Call to Action</div>
    </div>
    <div class="relative grow">
      <div class="text-sm p-3">
        Checklist of action items to be included in achieving the next goal/objective.
      </div>
      <ActionItems :actionable-id="winWinReport.win_win_report_id" :actionable-type="Model.WinWinReport"
        :type="ActionItemType.textarea" />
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