<template>
  <textarea
    :value="modelValue"
    class="block p-2.5 text-base w-full h-full text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-300 focus:border-blue-500 resize-none"
    :placeholder="placeholder"
    @input="handleInput($event.target.value)"
  ></textarea>
</template>

<script setup>
const props = defineProps(['modelValue', 'debounce', 'placeholder'])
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
