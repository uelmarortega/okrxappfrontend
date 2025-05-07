<template>
  <input
    @blur="$emit('blur')"
    ref="input"
    class="w-full border-0 py-1 dark:bg-black-800 dark:text-white dark:border-gray-600 dark:focus:ring-gray-600"
    @change="submit"
    v-model="form.current_value"
    type="text"
  />
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, watch } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// lib
import Form from '@/lib/Form'

// composables
import useStringMath from '@/composables/utils/useStringMath'

const emits = defineEmits(['blur'])

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input = ref<HTMLElement>()
const abortController = ref<AbortController>()
const form = ref<Form>(
  new Form({
    current_value: null,
    eager_loads: ['okrxEntries']
  })
)

// methods
function submit() {
  if (abortController.value) {
    abortController.value.abort()
  }

  if (typeof form.value?.current_value === 'string' && ! form.value.current_value.trim().length) {
    form.value.current_value = "0"
  }

  if (form.value.current_value) {
    if (typeof form.value.current_value === 'number') {
      form.value.current_value = form.value.current_value.toString()
    }

    form.value.current_value = useStringMath().stringMath(form.value.current_value.toString())

    abortController.value = new AbortController
    okrxStore().patch(props.okrx.okrx_id, form.value, abortController.value)
    .catch(() => {
      form.value.current_value = props.okrx.current_value
    })
    emits('blur')
  }
}

// methods
function focus() {
  input.value?.focus()
}

watch(
  () => props.okrx.current_value,
  () => {
    form.value.current_value = props.okrx.current_value
  },
  { immediate: true }
)

defineExpose({
  focus
})
</script>
