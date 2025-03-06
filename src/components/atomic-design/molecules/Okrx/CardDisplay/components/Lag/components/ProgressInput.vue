<template>
  <input
    @blur="$emit('blur')"
    ref="input"
    class="w-full border-0 py-1"
    @change="handleChange"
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
const isSubmitting = ref(false)
const form = ref<Form>(
  new Form({
    current_value: null,
    eager_loads: ['okrxEntries']
  })
)

// methods
function submit() {
  if (typeof form.value?.current_value === 'string' && ! form.value.current_value.trim().length) {
    form.value.current_value = "0"
  }

  if (form.value.current_value) {
    if (typeof form.value.current_value === 'number') {
      form.value.current_value = form.value.current_value.toString()
    }

    form.value.current_value = useStringMath().stringMath(form.value.current_value.toString())
    okrxStore().patch(props.okrx.okrx_id, form.value)
    .catch(() => {
      form.value.current_value = props.okrx.current_value
    })
    emits('blur')
  }
}

const handleChange = () => {
  if (!isSubmitting.value) {
    isSubmitting.value = true;
    submit();
    setTimeout(() => {
      isSubmitting.value = false; 
    }, 300); 
  }
};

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
