<template>
  <input
    ref="input"
    class="w-full border-0 py-1"
    v-model="props.okrx.current_value"
    type="text"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input = ref<HTMLElement>()

// methods
function focus() {
  input.value?.focus()
}

defineExpose({
  focus
})
</script>
