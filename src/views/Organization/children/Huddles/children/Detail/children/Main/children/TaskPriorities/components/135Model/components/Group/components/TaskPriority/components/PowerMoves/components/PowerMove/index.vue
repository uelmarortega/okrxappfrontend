<template>
  <div v-if="okrx && statement" class="power-move border border-gray-200 rounded text-sm bg-light point-this">
    <div>
      <ObjectiveKeyResult ref="ObjectiveKeyResult" :statement="statement" v-if="okrx.type == 'okr'" />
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

const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id === props.powerMove.okrx_id))
const statement = computed(() => {
  if (okrx.value?.type == 'okr') {
    return okrx.value.objective_statement
  } else {
    return okrx.value?.xfactor_statement
  }
})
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