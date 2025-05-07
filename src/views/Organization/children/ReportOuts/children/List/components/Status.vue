<template>
  <div :class="parseStatus(status)" class="__report-status">
    {{ status }}
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut';

// composables
import useSession from '@/composables/utils/Session/useSession';

// enums
import Model from '@/enum/modules/Model';
import SessionStatus from '@/enum/modules/session/SessionStatus';

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const status = computed(() => useSession().getLatestSession(props.reportOut.report_out_id, Model.ReportOut)?.status || SessionStatus.Pending)

function parseStatus(status: any) {
  switch (status) {
    case 'completed':
      return '__completed'
    case 'on-schedule':
      return '__on-schedule'
    case 'pending':
      return 'text-gray-500 border border-gray-500 bg-gray-200 dark:border-gray-600 dark:bg-black-800'
    case 'in-progress':
      return '__in-progress'
    case 'active':
      return '__active'
    case 'deactivated':
      return '__deactivated'
  }
}
</script>

<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__completed {
    color: #4D11F6;
    border: 1px solid #4D11F6;
    background-color: #4d11f62e;
  }

  &.__on-schedule {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__in-progress {
    color: #ffa953;
    border: 1px solid #ffa953;
    background-color: #ffa95333;
  }

  &.__active {
    color: #34d188;
    border: 1px solid #34d188;
    background-color: #34d18833;
  }

  &.__deactivated {
    color: #ff4e66;
    border: 1px solid #ff4e66;
    background-color: #ffa95333;
  }
}
</style>
