<template>
  <Draggable ref="draggable" class="relative grow" :list="props.topGoals" @sorted="handleSorted"
    :group="`huddle-top-goals-okrs`" handleButtonTop="5px" identifier-field="okrx_id">
    <template v-slot:body="{ item }">
      <TopGoalOkrx class="mb-3 !bg-white" :okrx-display="item" :showOptions="true" />
    </template>
  </Draggable>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// common components
import TopGoalOkrx from '../index.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import useOkrxDisplaySort from '@/composables/utils/Okrx/OkrxDisplay/useOkrxDisplaySort'

const props = defineProps({
  topGoals: {
    type: Array as PropType<OkrxDisplay[]>,
    required: true
  },
  organizationId: {
    type: Number,
    required: true
  }
})

function handleSorted(data: OkrxDisplay[]) {
  useOkrxDisplaySort().sort(data, props.organizationId, 'organization', OkrxDisplayType.TopGoalOkr)
}
</script>