<template>
  <input
    :value="modelValue"
    @input="handleInput($event.target.value)"
    class="block w-full text-base p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
  />
</template>
<script setup>
const props = defineProps(['modelValue', 'debounce'])
const emits = defineEmits(['update:modelValue'])

let debounceTimeout = null

const handleInput = (value) => {
  if (props.debounce) {
    clearTimeout(debounceTimeout)

    debounceTimeout = setTimeout(() => {
      emits('update:modelValue', value)
    }, props.debounce)
  } else {
    emits('update:modelValue', value)
  }
}
</script>
