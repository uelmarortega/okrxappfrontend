<template>
  <div class="relative z-10">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <ObjectiveStatementInput :input-class="inputClass" :paddingRight="paddingRight" :okrx="okrx" @showKeyResult="$emit('showKeyResult')" />
    <div class="options bg-white pl-2.5 absolute right-[10px] top-[50%] translate-y-[-50%] dark:bg-black-800">
      <div class="flex space-x-3">
        <button
          v-tippy="'Add Key Result'"
          @click="$emit('showKeyResult')"
          v-if="showKeyResultButton"
        >
          <KeyResultIcon />
        </button>
        <Comments :okrx="okrx" />
        <Converter :okrx="okrx" v-if="showConvertButton" />
        <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import Comments from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Comments/index.vue'
import ObjectiveStatementInput from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/ObjectiveStatementInput.vue'
import Converter from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Converter/index.vue'

// relative components
import Options from './components/Options.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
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
  }
})

defineEmits(['showKeyResult', 'showXFactor'])

// state
const options = ref<InstanceType<typeof Options>>()

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showKeyResultButton = computed(
  () => props.okrx.key_result_statement == null && !props.isKeyResultVisible
)
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 0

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
