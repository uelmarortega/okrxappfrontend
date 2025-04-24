<template>
  <div class="w-full okrx-container">
    <div class="bg-white rounded border border-gray-300 dark:border-gray-600">
      <ObjectiveStatement ref="objectiveStatement" @restored="$emit('restored')" @showKeyResult="focusOnKeyResult"
        @showXFactor="showXFactors" :okrx="okrx" :inputClass="isKeyResultVisible ? 'border-b rounded-b-none' : ''"
        :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="isXFactorsVisible"
        @handle-show-comments="$emit('showComments', okrx.okrx_id)" :readOnly="readOnly" :customAction="customAction">
        <template v-slot:appendOption>
          <slot name="appendOption" />
        </template>
      </ObjectiveStatement>
      <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="okrx" @enter="handleEnter"
        @editScoreboard="objectiveStatement?.edit('status')" />
    </div>

    <XFactorsVue ref="xFactorsVue" v-if="isXFactorsVisible && !hideXfactors && isDisplayedInQueue" :xFactors="xFactors"
      :okrxableId="okrx.okrxable_id" :okrxableType="okrx.okrxable_type" :parentId="okrx.okrx_id" :readOnly="readOnly"
      :mode="mode" :displayable="displayable" @showComments="handleXFactorShowComment"
      :isXFactorAiInsightsDisplayed="isXFactorAiInsightsDisplayed" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'
import { displayQueueStore } from '@/stores/display_queue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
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
  displayable: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user' | 'parked-okrx'>,
    default: 'okrx'
  },
  isXFactorAiInsightsDisplayed: {
    type: Boolean,
  },
  customAction: {
    type: Boolean
  },
})

//emit
const emits = defineEmits(['showComments', 'restored'])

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
        let match = entry.type == 'xfactor' && entry.parent_id == okrxId.value &&
          entry.okrxable_type == props.okrx.okrxable_type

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
const isDisplayedInQueue = computed(() => displayQueueStore().displayedEntries.find(i => i == getCurrentInstance()?.uid))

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

function handleXFactorShowComment(okrxId: number) {
  emits('showComments', okrxId)
}

onMounted(() => {
  displayQueueStore().enqueue(getCurrentInstance()?.uid as number)
})
onBeforeUnmount(() => {
  displayQueueStore().remove(getCurrentInstance()?.uid as number)
})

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
