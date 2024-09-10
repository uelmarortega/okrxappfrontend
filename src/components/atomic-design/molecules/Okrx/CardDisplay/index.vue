<template>
  <div>
    <Lag ref="lag" v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx"
      @fullNameClicked="$emit('fullNameClicked')" />
    <Lead ref="lead" v-else-if="okrx.scoreboard_type == ScoreboardType.Lead" :okrx="okrx"
      @fullNameClicked="$emit('fullNameClicked')" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue'

// stores
import { okrxTrendStore } from '@/stores/okrx/okrx_trend';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import Lag from './components/Lag/index.vue'
import Lead from './components/Lead/index.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';
import OkrxType from '@/enum/modules/okrx/OkrxType';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const lag = ref<typeof Lag>()
const lead = ref<typeof Lead>()

// methods
function editCurrentValue() {
  if (props.okrx.scoreboard_type == 'lag') {
    lag.value?.editCurrentValue()
  } else {
    lead.value?.editCurrentValue()
  }
}

onMounted(() => {
  if (props.okrx.type == OkrxType.Xfactor) {
    // fetch okrx trends
    okrxTrendStore().fetchTrends([props.okrx.okrx_id])
  }
})

defineExpose({
  editCurrentValue
})
</script>
