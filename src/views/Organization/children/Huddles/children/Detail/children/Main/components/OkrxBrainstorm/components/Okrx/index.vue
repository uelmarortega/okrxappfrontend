<template>
  <div class="bg-white rounded border border-gray-300 ">
    <ObjectiveStatement @showKeyResult="focusOnKeyResult" :okrx="okrx" :inputClass="{ 'border-b rounded-b-none' : isKeyResultVisible }" />
    <KeyResult ref="keyResult" v-if="isKeyResultVisible" :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// relative components
import ObjectiveStatement from './components/ObjectiveStatement.vue';
import KeyResult from './components/KeyResult.vue';
import { nextTick, ref, watch } from 'vue';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

// state
const isKeyResultVisible = ref(false)
const keyResult: any = ref(null)

// functions
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value.focus()
  })
}

watch(() => props.okrx.key_result_statement, () => {
  if (props.okrx.key_result_statement) {
    isKeyResultVisible.value = true
  }
}, { immediate: true})
</script>