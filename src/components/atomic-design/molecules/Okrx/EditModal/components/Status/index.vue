<template>
  <div class="absolute w-full h-full flex flex-col bg-gray-100">
    <div class="my-auto p-4" v-if="okrx.scoreboard_type == ScoreboardType.Lag">
      <div class="font-semibold">Scoreboard Status</div>
      <CardDisplay
        ref="cardDisplay"
        class="bg-white rounded border border-gray-300 overflow-hidden"
        :okrx="okrx"
      />
      <div class="mt-2">
        <span @click="focusUpdate" class="text-primary font-semibold cursor-pointer">
          Click here </span
        >, or click the figures to update the progress.
      </div>
    </div>
    <div class="p-4" v-if="okrx.scoreboard_type == ScoreboardType.Lead">
      <GraphicalDisplay
        class="bg-white rounded border border-gray-300 p-3 h-[300px]"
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

// functions
function focusUpdate() {
  cardDisplay.value?.editCurrentValue()
}
</script>
