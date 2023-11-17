<template>
  <div>
    <router-link
      class="border px-3 py-2 rounded text-primary"
      :to="{ name: 'report_out', params: { report_out_id: reportOut.report_out_id } }"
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
import type { ReportOut } from '@/types/ReportOut/ReportOut'

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})
</script>
