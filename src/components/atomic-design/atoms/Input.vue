<template>
  <input ref="input" :value="modelValue" :required="required" @keydown.enter="$emit('enter')"
    @input="handleInput($event.target.value)" @change="handleInput($event.target.value, true)" :class="[inputClass, 'dark:text-white dark:border-gray-600 dark:placeholder-gray-400']"
    class="block w-full h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:bg-black-600 dark:text-white dark:border-gray-600 dark:focus:ring-0"
    :type="type" :placeholder="placeholder" />
</template>
<script setup>
// npm dependencies
import { ref, computed } from 'vue'

const props = defineProps(['modelValue', 'debounce', 'type', 'size', 'required', 'placeholder'])
const emits = defineEmits(['update:modelValue', 'enter'])

let debounceTimeout = null
const input = ref(null)

// computed
const inputClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-2 py-1 text-sm'
    case 'lg':
      return 'px-4 py-3 text-lg'
    default:
      return 'px-3 py-2 text-base'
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
.no-focus-visible:focus-visible {
  outline: none !important;
}
</style>