<template>
  <div class="absolute w-full h-full flex flex-col bg-gray-100 dark:bg-black-700">
    <div class="my-auto p-4" v-if="okrx.scoreboard_type == ScoreboardType.Lag">
      <div class="font-semibold dark:text-black-400">Scoreboard Status</div>
      <CardDisplay
        ref="cardDisplay"
        class="bg-white rounded border border-gray-300 dark:border-gray-600 overflow-hidden"
        :okrx="okrx"
      />
      <div class="mt-2 dark:text-black-400">
        <span @click="focusUpdate" class="text-primary dark:text-white font-semibold cursor-pointer">
          Click here 
        </span>, or click the figures to update the progress.
      </div>
    </div>
    <div class="p-4" v-if="okrx.scoreboard_type == ScoreboardType.Lead">
      <GraphicalDisplay
        class="bg-white rounded border border-gray-300 p-3 h-[300px] dark:bg-black-900 dark:text-white dark:border-gray-600"
        :okrx="okrx"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'
import GraphicalDisplay from '@/components/atomic-design/molecules/Okrx/GraphicalDisplay/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const cardDisplay = ref<typeof CardDisplay>()

// methods
function focusUpdate() {
  cardDisplay.value?.editCurrentValue()
}
</script>
