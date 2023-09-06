<template>
  <input
    ref="input"
    :value="modelValue"
    @input="handleInput($event.target.value)"
    @change="handleInput($event.target.value, true)"
    class="block w-full text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
  />
</template>
<script setup>
// npm dependencies
import { ref } from 'vue';

const props = defineProps(['modelValue', 'debounce'])
const emits = defineEmits(['update:modelValue'])

let debounceTimeout = null
const input = ref(null)

const handleInput = (value, force) => {
  if (props.debounce && !force) {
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
    input.value.focus()
  }
})
</script>
