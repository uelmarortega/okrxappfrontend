<template>
  <div>
    <JoinBtn :sessionableId="reportOut.report_out_id" :sessionableType="Model.ReportOut" isNotRecurring
      sessionName="Report Out" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// enums
import Model from '@/enum/modules/Model';

// common components
import JoinBtn from '@/components/atomic-design/molecules/Session/JoinBtn/index.vue';

defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})
</script>
