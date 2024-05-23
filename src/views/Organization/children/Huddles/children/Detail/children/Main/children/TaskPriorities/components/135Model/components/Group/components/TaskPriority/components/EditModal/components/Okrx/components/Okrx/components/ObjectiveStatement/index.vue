<template>
  <div class="relative">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <ObjectiveStatementInput :input-class="inputClass" :paddingRight="paddingRight" :okrx="okrx" @showKeyResult="$emit('showKeyResult')" />
    <div class="options absolute right-[10px] top-[7px]">
      <div class="flex space-x-3">
        <Comments :okrx="okrx" />
        <Options ref="options" :okrx="okrx" :powerMoveId="powerMoveId"/>
      </div>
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

// relative components
import Options from './components/Options.vue'
import ObjectiveStatementInput from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/ObjectiveStatementInput.vue'
import Comments from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Comments/index.vue'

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
  powerMoveId:{
    type: Number as PropType<number>,
    required: true
  }
})

defineEmits(['showKeyResult', 'showXFactor', 'restored'])

// state
const options = ref<InstanceType<typeof Options>>()


// computed
const showKeyResultButton = computed(
  () => props.okrx.key_result_statement == null && !props.isKeyResultVisible
)
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showKeyResultButton.value) {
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
