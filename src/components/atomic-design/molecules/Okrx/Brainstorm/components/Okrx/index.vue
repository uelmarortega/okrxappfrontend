<template>
  <div>
    <div class="bg-white rounded border border-gray-300 ">
      <ObjectiveStatement @showKeyResult="focusOnKeyResult" @showXFactor="showXFactors" :okrx="okrx"
        :inputClass="isKeyResultVisible ? 'border-b rounded-b-none' : ''" :isKeyResultVisible="isKeyResultVisible"
        :isXFactorsVisible="isXFactorsVisible" />
      <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="okrx" />
    </div>

    <XFactorsVue ref="xFactorsVue" v-if="isXFactorsVisible" :xFactors="xFactors" :okrxableId="okrx.okrxable_id"
      :okrxableType="okrx.okrxable_type" :parentId="okrx.okrx_id" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, onMounted, type PropType, getCurrentInstance } from 'vue';

// store
import { okrxStore } from '@/stores/okrx/okrx';

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue';
import KeyResult from './components/KeyResult/index.vue';
import XFactorsVue from './components/XFactors/index.vue';
import type { Okrx } from '@/types/Okrx/Okrx';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult: any = ref(null)
const xFactorsVue: any = ref(null)

// computed
const okrxId = computed(() => props.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore().entries.filter((entry: any) => entry.type == 'xfactor' && entry.parent_id == okrxId.value).sort((a: any, b: any) => a.order - b.order)
})

// functions
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value.focus()
  })
}

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
}

watch(() => props.okrx.key_result_statement, () => {
  if (props.okrx.key_result_statement) {
    isKeyResultVisible.value = true
  }
}, { immediate: true })

watch(() => xFactors, () => {
  if (xFactors.value.length > 0) {
    isXFactorsVisible.value = true
  }
}, {
  immediate: true
})
</script>