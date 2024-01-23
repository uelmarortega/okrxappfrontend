<template>
  <div v-if="okrx.status != Status.Draft" class="flex">
    <div class="p-2 border-r space-y-3">
      <KeyResultIcon v-tippy="'Key Result'" />
      <CumulativeAverageIcon class="ml-0.5" v-if="okrx.progress_type === 'cumulative'" v-tippy="'This goal is a Cumulative Average'" />
    </div>
    <CardDisplay class="grow" :okrx="okrx" @fullNameClicked="$emit('editScoreboard')" />
  </div>
  <div v-else class="relative">
    <div class="absolute top-[50%] translate-y-[-50%] left-2">
      <KeyResultIcon v-tippy="'Key Result'" />
    </div>
    <input
      @change="submit"
      @keydown.enter="$emit('enter')"
      ref="input"
      v-model="form.key_result_statement"
      type="text"
      class="pl-8 bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded rounded-t-none focus:ring-blue-300 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-300 dark:focus:border-blue-500"
      placeholder="Type your Key Result here"
      required
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import CumulativeAverageIcon from '@/components/atomic-design/atoms/icons/okrx/CumulativeAverage.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import Status from '@/enum/modules/okrx/Status'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input: any = ref(null)
const form: any = ref(
  new Form({
    key_result_statement: null,
    type: 'okr'
  })
)

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

function focus() {
  var _input = input.value as HTMLElement
  _input.focus()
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
  focus
})
</script>
