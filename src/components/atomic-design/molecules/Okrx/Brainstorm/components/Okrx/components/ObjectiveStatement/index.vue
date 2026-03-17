<template>
  <div class="relative" data-okrx-objective>
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <ObjectiveStatementInput :input-class="inputClass" :paddingRight="paddingRight" :okrx="okrx"
      @showKeyResult="$emit('showKeyResult')" />
    <div v-show="!readOnly" class="options absolute right-[10px] top-[7px]">
      <div class="flex space-x-3">
        <button v-tippy="'Add Key Result'" @click="$emit('showKeyResult')" v-if="showKeyResultButton">
          <KeyResultIcon />
        </button>
        <button v-tippy="'Add XFactors'" v-if="!isXFactorsVisible" @click="$emit('showXFactor')">
          <XFactorIcon />
        </button>
        <Converter :okrx="okrx" v-if="showConvertButton" />
        <Comments :okrx="okrx" @showComments="$emit('handleShowComments')" />
        <Options ref="options" @restored="$emit('restored')" :okrx="okrx" />
      </div>
    </div>
    <!-- this custom menu is available only if props customAction is set -->
    <div v-show="customAction" class="options absolute right-[10px] top-[7px]">
      <slot name="appendOption" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'

// relative components
import Options from './components/Options.vue'
import Converter from './components/Converter/index.vue'
import Comments from './components/Comments/index.vue'
import ObjectiveStatementInput from './components/ObjectiveStatementInput.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  inputClass: {
    type: String,
    default: ''
  },
  isKeyResultVisible: {
    type: Boolean
  },
  isXFactorsVisible: {
    type: Boolean
  },
  readOnly: {
    type: Boolean
  },
  customAction: {
    type: Boolean
  }
})

defineEmits(['showKeyResult', 'showXFactor', 'restored', 'handleShowComments'])

// state
const options = ref<InstanceType<typeof Options>>()

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showKeyResultButton = computed(
  () => props.okrx.key_result_statement == null && !props.isKeyResultVisible
)
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showKeyResultButton.value) {
    padding += 30
  }

  if (showConvertButton.value) {
    padding += 30
  }

  if (!props.isXFactorsVisible) {
    padding += 30
  }

  if (showOptions.value) {
    padding += 30
  }

  return padding
})

// methods
function edit(view: string) {
  options.value?.editOkrx(view)
}

defineExpose({
  edit
})
</script>
