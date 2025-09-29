<template>
  <input @change="submit" @keydown.enter="$emit('enter')" ref="input" v-model="form.key_result_statement" type="text"
    :class="form.errors.any() ? 'border border-red-500' : 'border-0'"
    class="pl-8 bg-transparent text-gray-900 text-sm rounded rounded-t-none focus:ring-blue-300 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-300 dark:focus:border-blue-500"
    placeholder="Type your Key Result here" required />
</template>
<script setup lang="ts">
// 
import { onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const input = ref<HTMLElement>()
const form = ref(
  new Form({
    key_result_statement: null,
    type: 'okr'
  })
)

// methods
function submit() {
  okrxStore()
    .patch(props.okrx.okrx_id, form.value)
    .catch((error) => {
      if (error.response && error.response.status === 422) {
        const errors = error.response.data.errors
        const errorMessages = Object.values(errors).flat().join('\n')
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: errorMessages
        })
      }
    })
}
function focus() {
  var _input = input.value as HTMLElement
  _input.focus()
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(
  () => props.okrx.objective_statement,
  () => {
    form.value.fill(props.okrx)
  }
)

defineExpose({
  focus
})
</script>