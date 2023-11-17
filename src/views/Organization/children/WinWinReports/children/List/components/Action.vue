<template>
  <div>
    <router-link
      class="border px-3 py-2 rounded text-primary"
      :to="{
        name: 'win_win_report.huddle_statistics',
        params: { win_win_report_id: winWinReport.win_win_report_id }
      }"
    >
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  }
})
</script>
