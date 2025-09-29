<template>
  <input :class="inputClass" v-model="form.objective_statement" type="text" @change="submit" name="objective_statement"
    @keydown.enter="$emit('showKeyResult')" :style="{ paddingRight: `${paddingRight}px` }"
    class="pl-8 p-1 bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-300 focus:border-blue-500 block w-full dark:bg-black-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-300 dark:focus:border-blue-500"
    placeholder="Type your Objective here" required />
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  inputClass: {
    type: String,
    default: ''
  },
  paddingRight: {
    type: Number,
    default: 0
  },
})

const form = ref(
  new Form({
    objective_statement: null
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

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(
  () => props.okrx.objective_statement,
  () => {
    form.value.fill(props.okrx)
  }
)
</script>