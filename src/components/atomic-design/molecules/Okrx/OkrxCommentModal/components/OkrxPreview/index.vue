<template>
  <div>
    <div v-if="okrx.type === OkrxType.Okr" class="bg-white rounded border border-gray-300 dark:border-gray-600">
      <ObjectiveStatement
        @restored="$emit('restored')"
        @showKeyResult="focusOnKeyResult"
        :okrx="okrx"
        :inputClass="isKeyResultVisible ? 'border-b dark:border-b-gray-600 rounded-b-none' : ''"
        :isKeyResultVisible="isKeyResultVisible"
        :isXFactorsVisible="isXFactorsVisible"
      />
      <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="okrx" />
    </div>
    <XFactor :okrx="okrx" v-else-if="okrx.type === OkrxType.Xfactor" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { nextTick, ref, watch, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import OkrxType from '@/enum/modules/okrx/OkrxType'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/KeyResult/index.vue'
import XFactor from './components/XFactor/index.vue'
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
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
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult: any = ref(null)

// methods
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value.focus()
  })
}

watch(
  () => props.okrx.key_result_statement,
  () => {
    if (props.okrx.key_result_statement || props.okrx.status === Status.Active) {
      isKeyResultVisible.value = true
    }
  },
  { immediate: true }
)
</script>
