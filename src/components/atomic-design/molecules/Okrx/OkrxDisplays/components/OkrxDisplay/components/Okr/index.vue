<template>
  <div>
    <div class="rounded">
      <ObjectiveStatement ref="objectiveStatement" @showKeyResult="focusOnKeyResult" @showXFactor="showXFactors"
        :okrx="okrx" :okrxDisplay="okrxDisplay"
        :inputClass="isKeyResultVisible || okrx.status === Status.Active ? 'border-b rounded-b-none dark:border-b-gray-600' : ''"
        :isKeyResultVisible="isKeyResultVisible || okrx.status === Status.Active"
        :isXFactorsVisible="isXFactorsVisible" />
      <KeyResult ref="keyResult" v-if="isKeyResultVisible || okrx.status === Status.Active" :okrx="okrx" @editScoreboard="objectiveStatement?.edit('status')" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, type PropType } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  }
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult = ref<InstanceType <typeof KeyResult>>()
const xFactorsVue: any = ref(null)
const objectiveStatement = ref<InstanceType <typeof ObjectiveStatement>>()

// computed
const okrxId = computed(() => props.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore()
    .entries.filter((entry: any) => entry.type == 'xfactor' && entry.parent_id == okrxId.value)
    .sort((a: any, b: any) => a.order - b.order)
})

// methods
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value?.focus()
  })
}

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
}

watch(
  () => props.okrx.key_result_statement,
  () => {
    if (props.okrx.key_result_statement) {
      isKeyResultVisible.value = true
    }
  },
  { immediate: true }
)

watch(
  () => xFactors,
  () => {
    if (xFactors.value.length > 0) {
      isXFactorsVisible.value = true
    }
  },
  {
    immediate: true
  }
)
</script>
