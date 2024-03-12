<template>
  <div>
    <div class="bg-white rounded border border-gray-300">
      <div v-if="okrx.type === 'okr'">
        <ObjectiveStatement  ref="objectiveStatement" @showKeyResult="focusOnKeyResult"
        @showXFactor="showXFactors" :okrx="okrx" :inputClass="isKeyResultVisible ? 'border-b rounded-b-none' : ''"
        :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="false" />
        <KeyResult ref="keyResult" :okrx="okrx" @enter="handleEnter" v-if="okrx.key_result_statement"
        @editScoreboard="objectiveStatement?.edit('status')" />
      </div> 
      <div  v-else>
        <XFactor ref="xFactorsVue" :okrx="okrx"
        :okrxableId="okrx.okrxable_id" :okrxableType="okrx.okrxable_type" :parentId="okrx.okrx_id" :readOnly="readOnly"
        :mode="mode" />
      </div>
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

// enum
import Status from '@/enum/modules/okrx/Status'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import XFactor from './components/XFactor/index.vue'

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
const keyResult = ref<InstanceType<typeof KeyResult>>()
const xFactorsVue: any = ref(null)
const objectiveStatement = ref<InstanceType<typeof ObjectiveStatement>>()

// computed
const okrxId = computed(() => props.okrx.okrx_id)
const xFactors = computed(() => {
  return okrxStore()
    .entries.filter(
      (entry: any) => {
        let match = entry.type == 'xfactor' && entry.parent_id == okrxId.value

        if (props.stateFilter) {
          match = match && props.stateFilter(entry)
        }

        if (!props.isIncludeRetired) {
          match = match && entry.status !== Status.Retired
        }
        return match
      }

    )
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
function handleEnter() {
  showXFactors()
}

watch(
  () => [props.okrx.key_result_statement, props.okrx.status],
  () => {
    if (props.okrx.key_result_statement || props.okrx.status === Status.Active) {
      isKeyResultVisible.value = true
    }
  },
  { immediate: true }
)

watch(
  () => xFactors.value,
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
