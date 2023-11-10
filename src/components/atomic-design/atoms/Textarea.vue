<template>
  <textarea
    ref="textarea"
    :value="modelValue"
    class="block text-base w-full h-full text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-300 focus:border-blue-500 resize-none"
    :placeholder="placeholder"
    @input="($event: any) => handleInput($event.target.value)"
  ></textarea>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

const props = defineProps(['modelValue', 'debounce', 'placeholder'])
const emits = defineEmits(['update:modelValue'])

// states
const textarea = ref<HTMLElement>()

let debounceTimeout: number = 0

const handleInput = (value: any) => {
  if (props.debounce) {
    clearTimeout(debounceTimeout)

    debounceTimeout = setTimeout(() => {
      emits('update:modelValue', value)
    }, props.debounce)
  } else {
    emits('update:modelValue', value)
  }
}

defineExpose({
  focus: () => {
    textarea.value?.focus()
  }
})
</script>
