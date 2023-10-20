<template>
  <input
    ref="input"
    :value="modelValue"
    @input="handleInput($event.target.value)"
    @change="handleInput($event.target.value, true)"
    class="block w-full text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500"
    :class="inputClass"
  />
</template>
<script setup>
// npm dependencies
import { computed, ref } from 'vue';

const props = defineProps(['modelValue', 'debounce', 'size'])
const emits = defineEmits(['update:modelValue'])

let debounceTimeout = null
const input = ref(null)

// computed
const inputClass = computed(() => {
  switch(props.size) {
    case 'sm':
      return 'px-2 py-1 text-sm'
    case 'md':
      return 'px-3 py-2 text-base'
    case 'lg':
      return 'px-4 py-3 text-lg'
  }
})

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
