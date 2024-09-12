<template>
  <div v-if="okrxTrend">
    <Lag ref="lag" v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx"
      @fullNameClicked="$emit('fullNameClicked')" :okrxTrend="okrxTrend.trends[0]" />
    <Lead ref="lead" v-else-if="okrx.scoreboard_type == ScoreboardType.Lead" :okrx="okrx"
      @fullNameClicked="$emit('fullNameClicked')" :okrxTrend="okrxTrend" />
  </div>
  <div v-else class="p-2 animate-pulse">
    <div class="h-[70px] bg-gray-100 rounded dark:bg-gray-700"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'

// stores
import { okrxTrendStore } from '@/stores/okrx/okrx_trend';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import Lag from './components/Lag/index.vue'
import Lead from './components/Lead/index.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const lag = ref<typeof Lag>()
const lead = ref<typeof Lead>()
const isLoading = ref(false)

const okrxTrend = computed(() => okrxTrendStore().entries.find(i => i.okrx_id == props.okrx.okrx_id))

// methods
function editCurrentValue() {
  if (props.okrx.scoreboard_type == 'lag') {
    lag.value?.editCurrentValue()
  } else {
    lead.value?.editCurrentValue()
  }
}

onMounted(() => {
  isLoading.value = true
  okrxTrendStore().fetch([props.okrx.okrx_id])
})

defineExpose({
  editCurrentValue
})
</script>
