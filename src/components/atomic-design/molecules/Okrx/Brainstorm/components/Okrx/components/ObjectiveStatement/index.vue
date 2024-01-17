<template>
  <div class="relative">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon v-tippy="'Objective'" />
    </div>
    <input
      :class="inputClass"
      v-model="form.objective_statement"
      type="text"
      @change="submit"
      name="objective_statement"
      @keydown.enter="$emit('showKeyResult')"
      :style="{ paddingRight: `${paddingRight}px` }"
      class="pl-8 p-1 bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-300 focus:border-blue-500 block w-full dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-300 dark:focus:border-blue-500"
      placeholder="Type your Objective here"
      required
    />
    <div class="options absolute right-[10px] top-[7px]">
      <div class="flex space-x-3">
        <button
          v-tippy="'Add Key Result'"
          @click="$emit('showKeyResult')"
          v-if="showKeyResultButton"
        >
          <KeyResultIcon />
        </button>
        <button v-tippy="'Add XFactors'" v-if="!isXFactorsVisible" @click="$emit('showXFactor')">
          <XFactorIcon />
        </button>
        <Converter :okrx="okrx" v-if="showConvertButton" />
        <Comments :okrx="okrx" />
        <Options ref="options" @restored="$emit('restored')" :okrx="okrx" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'

// relative components
import Options from './components/Options.vue'
import Converter from './components/Converter/index.vue'
import Comments from './components/Comments/index.vue'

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
  }
})

defineEmits(['showKeyResult', 'showXFactor', 'restored'])

// state
const form: any = ref(
  new Form({
    objective_statement: null
  })
)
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
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}
function edit(view: string) {
  options.value?.editOkrx(view)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(
  () => props.okrx.objective_statement,
  () => {
    form.value.fill(props.okrx)
  }
)

defineExpose({
  edit
})
</script>
