<template>
  <input
    ref="input"
    :value="modelValue"
    @input="handleInput($event.target.value)"
    @change="handleInput($event.target.value, true)"
    :class="inputClass"
    class="block w-full h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus no-focus-visible focus:ring-2 focus:ring-blue-300"
    :type="type"
  />
</template>
<script setup>
// npm dependencies
import { ref, computed } from 'vue'

const props = defineProps(['modelValue', 'debounce', 'type', 'size'])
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

<style type="scss" scoped>
.no-focus:focus {
  border: none;
}
.no-focus-visible:focus-visible {
  outline: none !important;
}
</style>
