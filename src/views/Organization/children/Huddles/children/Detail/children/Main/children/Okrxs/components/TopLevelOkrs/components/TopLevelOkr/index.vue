<template>
  <div>
    <div class="rounded bg-white border" v-if="okrx">
      <ObjectiveStatement ref="objectiveStatement"
        :okrx="okrx" :okrxDisplay="okrxDisplay"
        :inputClass="'border-b rounded-b-none'" />
      <KeyResult ref="keyResult" :okrx="okrx" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import { okrxStore } from '@/stores/okrx/okrx'

const props = defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// state
const objectiveStatement = ref<InstanceType <typeof ObjectiveStatement>>()

// computed
const okrx = computed(() => okrxStore().entries.find(i => i.okrx_id == props.okrxDisplay.okrx_id))
</script>
