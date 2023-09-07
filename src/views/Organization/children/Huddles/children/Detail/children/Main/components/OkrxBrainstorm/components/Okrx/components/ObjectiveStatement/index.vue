<template>
  <div class="relative">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <ObjectiveIcon />
    </div>
    <input :class="inputClass" v-model="form.objective_statement" type="text" @change="submit"
      @keydown.enter="$emit('showKeyResult')"
      :style="{ paddingRight: `${paddingRight}px` }"
      class="pl-8 p-1 bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-500 focus:border-blue-500 block w-full dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your Objective here" required>
    <div class="options absolute right-[10px] top-[50%] translate-y-[-50%]">
      <div class="flex space-x-3">
        <button @click="$emit('showKeyResult')" v-if="showKeyResultButton">
          <KeyResultIcon text="Add Key Result" />
        </button>
        <button v-if="!isXFactorsVisible" @click="$emit('showXFactor')">
          <XFactorIcon text="Add XFactors" />
        </button>
        <button v-if="showConvertButton">
          <ScoreboardIcon text="Covert to Scoreboard" />
        </button>
        <Options :okrx="okrx"/>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue';

// lib
import Form from "@/lib/Form";

// store
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import ScoreboardIcon from '@/components/atomic-design/molecules/icons/okrx/Scoreboard.vue';
import ObjectiveIcon from '@/components/atomic-design/molecules/icons/okrx/Objective.vue';
import KeyResultIcon from '@/components/atomic-design/molecules/icons/okrx/KeyResult.vue';
import XFactorIcon from '@/components/atomic-design/molecules/icons/okrx/XFactor.vue';

// relative components
import Options from './components/Options.vue';

const props = defineProps({
  okrx: {
    type: Object,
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
    type: Boolean,
  },
})

defineEmits(['showKeyResult', 'showXFactor'])

// state
const form: any = ref(new Form({
  objective_statement: null,
  type: 'okr',
}))

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showKeyResultButton = computed(() => props.okrx.key_result_statement == null && !props.isKeyResultVisible)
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

// functions
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(() => props.okrx.objective_statement, () => {
  form.value.fill(props.okrx)
})
</script>