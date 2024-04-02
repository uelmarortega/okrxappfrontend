<template>
  <div class="okrx-brainstorm " >
    <div  :class="xFactors.length > 0 ? 'has-children' : ''">
      <ObjectiveStatement ref="objectiveStatement"
        @showXFactor="showXFactors" :okrx="okrx" 
        :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="isXFactorsVisible" />
      <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="okrx" />
    </div>

    <XFactorsVue ref="xFactorsVue" v-if="isXFactorsVisible && !hideXfactors" :xFactors="xFactors"
      :okrxableId="okrx.okrxable_id" :okrxableType="okrx.okrxable_type" :parentId="okrx.okrx_id" :readOnly="readOnly"
      :mode="mode" />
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
import ObjectiveStatement from './components/ObjectiveStatement.vue'
import KeyResult from './components/KeyResult.vue'
import XFactorsVue from './components/XFactors/index.vue'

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

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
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
<style lang="scss" scoped>
.okrx-brainstorm {
    position: relative;

    .has-children {
        position: relative;
        &::before {
            position: absolute;
            content: '';
            margin-top: 15px;
            height: 100%;
            width: 1px;
            background: #d1d3e2;
            left: 15px;
        }
    }

    img {
        position: relative;
        z-index: 1;
        background: white;
    }

    &:hover {
        background: var(--light);
    }
}

</style>
