<template>
  <div v-if="okrx.status != Status.Draft" class="flex" data-okrx-key-result>
    <div class="p-2 border-r space-y-3 dark:bg-black-600 dark:border-r-gray-600">
      <KeyResultIcon v-tippy="'Key Result'" />
      <CumulativeAverageIcon class="ml-0.5" v-if="okrx.progress_type === 'cumulative'" v-tippy="'This goal is a Cumulative Average'" />
    </div>
    <CardDisplay class="grow" :okrx="okrx" @fullNameClicked="$emit('editScoreboard')" />
  </div>
  <div v-else class="relative" data-okrx-key-result>
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <KeyResultIcon v-tippy="'Key Result'" />
    </div>
    <KeyResultStatement ref="keyResultStatement" :okrx="okrx" @enter="$emit('enter')" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import Status from '@/enum/modules/okrx/Status'

// common components
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import CumulativeAverageIcon from '@/components/atomic-design/atoms/icons/okrx/CumulativeAverage.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'

// relative components
import KeyResultStatement from './components/KeyResultStatement.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// refs
const keyResultStatement = ref<InstanceType <typeof KeyResultStatement>>()

// functions
function focus() {
  keyResultStatement.value?.focus()
}

defineExpose({
  focus
})
</script>
