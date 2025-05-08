<template>
  <div v-if="okrx.status == 'active'" class="flex">
    <div class="p-2 border-r dark:border-r-gray-600 dark:bg-black-600">
      <KeyResultIcon v-tippy="'Key Result'" />
    </div>
    <CardDisplay class="grow" :okrx="okrx" @fullNameClicked="showGraphicalPresentation" />

    <GraphicalDisplayModal ref="graphicalDisplayModal" :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// custom types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import GraphicalDisplayModal from '@/components/atomic-design/molecules/Okrx/GraphicalDisplayModal/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// refs
const graphicalDisplayModal = ref<InstanceType <typeof GraphicalDisplayModal>>()

// functions
function showGraphicalPresentation() {
  graphicalDisplayModal.value?.show()
}
</script>
