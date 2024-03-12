<template>
  <div :class="parseStatus(status)" class="__report-status" v-if="status">
    {{ status == SessionStatus.Ended ? 'completed' : (status == SessionStatus.Pending ? (schedule ? 'on-schedule' :
    'on-hold') : status) }}
  </div>
  <!-- purposely cater the newly created retro -->
  <div class="__on-schedule __report-status" v-else>
    on schedule
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import useSession from '@/composables/utils/Session/useSession';
import Model from '@/enum/modules/Model';
import type { Schedule } from '@/types/Schedule/Schedule';


const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
  schedule: {
    type: Object as PropType<Schedule>,
  },
})

// computed
const status = computed(() => useSession().getLatestSession(props.retrospective.retrospective_id, Model.Retrospective)?.status)

function parseStatus(status: any) {
  switch (status) {
    case 'ended':
      return '__ended'
    case 'completed':
      return '__completed'
    case 'in-progress':
      return '__in-progress'
    case 'pending':
      return '__pending'
    // case 'active':
    //   return '__active'
    // case 'deactivated':
    //   return '__deactivated'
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

  &.__ended {
    color: #1560f6;
    border: 1px solid #1560f6;
    background-color: #1560f633;
  }

  &.__completed {
    color: #1560f6;
    border: 1px solid #1560f6;
    background-color: #1560f633;
  }

  &.__pending,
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
