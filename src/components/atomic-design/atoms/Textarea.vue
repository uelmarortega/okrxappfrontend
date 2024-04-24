<template>
  <textarea ref="textarea" :value="modelValue"
    class="block text-base w-full h-full text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-300 focus:border-blue-500"
    :placeholder="placeholder" @input="($event: any) => { handleInput($event.target.value); }" @change="handleChange"></textarea>
</template>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch } from 'vue'

const props = defineProps(['modelValue', 'debounce', 'placeholder', 'emitChangeOnModelUpdate'])
const emits = defineEmits(['update:modelValue', 'change'])

// states
const textarea = ref<HTMLElement>()

let debounceTimeout: any = 0

const handleInput = (value: any) => {
  if (props.debounce) {
    clearTimeout(debounceTimeout)

    debounceTimeout = setTimeout(() => {
      emits('update:modelValue', value)
      emits('change')
    }, props.debounce)
  } else {
    emits('update:modelValue', value)
  }
}
function handleChange(evt: any) {
  clearTimeout(debounceTimeout)
  emits('update:modelValue', evt.target.value)
  emits('change')
}

// functions
function resize() {
  if (textarea.value) {
    textarea.value.style.height = (textarea.value.scrollHeight + 2) + "px";
  }
}

onMounted(() => {
  resize()
})

watch(() => props.modelValue, () => {
  resize()
}, { immediate: true })

// functions
function resize() {
  if (textarea.value) {
    textarea.value.style.height = (textarea.value.scrollHeight + 2) + "px";
  }
}

onMounted(() => {
  resize()
})

watch(() => props.modelValue, () => {
  resize()
}, { immediate: true })

defineExpose({
  focus: () => {
    textarea.value?.focus()
  }
})
</script>