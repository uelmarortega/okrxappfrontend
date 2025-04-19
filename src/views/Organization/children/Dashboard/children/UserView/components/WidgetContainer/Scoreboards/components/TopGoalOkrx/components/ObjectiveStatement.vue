<template>
  <div class="relative z-10">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <input
      readonly
      :class="inputClass"
      :value="okrx.objective_statement ?? okrx.xfactor_statement"
      type="text"
      name="objective_statement"
      @keydown.enter="$emit('showKeyResult')"
      :style="{ paddingRight: `${paddingRight}px` }"
      class="pl-8 p-1 bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded focus:ring-0 focus:border-b-gray-300 block w-full dark:bg-black-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-300 dark:focus:border-blue-500"
      placeholder="Type your Objective here"
      required
    />
    <div v-if="showOptions" class="options absolute right-[10px] top-[50%] translate-y-[-50%]">
      <div class="flex space-x-3">
        <Options ref="options" :okrx="okrx" :okrxDisplay="okrxDisplay" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay'
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import Options from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/Okrxs/components/TopLevelOkrs/components/TopLevelOkr/components/ObjectiveStatement/components/Options.vue'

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
  },
  showOptions: {
    type: Boolean,
    default: false
  }
})

defineEmits(['showKeyResult', 'showXFactor'])

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showKeyResultButton = computed(
  () => props.okrx.key_result_statement == null && !props.isKeyResultVisible
)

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

  return padding
})
</script>
