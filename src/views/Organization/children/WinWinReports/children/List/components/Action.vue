<template>
  <div>
    <JoinBtn :sessionableId="winWinReport.win_win_report_id" :sessionableType="Model.WinWinReport" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})
</script>
