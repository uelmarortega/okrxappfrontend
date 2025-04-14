<template>
  <div class="power-move border border-gray-200 rounded text-sm bg-light point-this dark:border-gray-600 dark:bg-black-800 dark:text-white">
    <div>
      <ObjectiveKeyResult ref="ObjectiveKeyResult" :statement="statement" v-if="okrxHistory?.type == 'okr'" />
      <XFactor ref="XFactor" :statement="statement" v-else />
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, watch } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// relative components
import ObjectiveKeyResult from './components/ObjectiveKeyResult.vue';
import XFactor from './components/XFactor.vue';

const props = defineProps({
  powerMove: {
    type: Object,
    required: true
  },
})

const okrxHistory = ref()
const okrx: any = computed(() => okrxStore().entries.find(i => i.okrx_id === props.powerMove.okrx_id))
const statement = computed(() => {
  if (okrxHistory?.value?.type == 'okr') {
    return okrxHistory.value?.objective_statement
  } else {
    return okrxHistory.value?.xfactor_statement
  }
})

watch(
  () => okrxStore().entries.values,
  () => {
    okrxHistory.value = okrx.value
  },
  {
    immediate: true
  }
)
</script>

<style lang="scss" scoped>
.power-move {
  max-width: 150px;
  display: inline-block;

  &.is-loading {
    cursor: progress !important;
  }
}
</style>