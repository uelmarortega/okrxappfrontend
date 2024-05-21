<template>
  <div class=" cursor-pointer" @click="$emit('openChats', okrx.okrx_id)">
    <div class="bg-white rounded border border-gray-300">
      <div v-if="okrx.type === 'okr'">
        <ObjectiveStatement  ref="objectiveStatement" @showKeyResult="focusOnKeyResult"
        @showXFactor="showXFactors" :okrx="okrx" :inputClass="isKeyResultVisible ? 'border-b rounded-b-none' : ''"
        :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="false" :powerMoveId="powerMoveId" />
        <KeyResult ref="keyResult" :okrx="okrx" @enter="handleEnter"
        @editScoreboard="objectiveStatement?.edit('status')" />
      </div> 
      <div  v-else>
        <XFactorVue ref="xFactorsVue" :okrx="okrx"
        :okrxableId="okrx.okrxable_id" :okrxableType="okrx.okrxable_type" :parentId="okrx.okrx_id" :readOnly="readOnly"
        :mode="mode" :powerMoveId="powerMoveId" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { nextTick, ref,type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/KeyResult/index.vue'
import XFactorVue from './components/XFactor/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  hideXfactors: {
    type: Boolean
  },
  stateFilter: {
    type: Function,
  },
  isIncludeRetired: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user'>,
    default: 'okrx'
  },
  powerMoveId:{
    type: Number,
    required: true
  }
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult = ref<InstanceType<typeof KeyResult>>()
const xFactorsVue: any = ref(null)
const objectiveStatement = ref<InstanceType<typeof ObjectiveStatement>>()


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
function handleEnter() {
  showXFactors()
}


</script>
