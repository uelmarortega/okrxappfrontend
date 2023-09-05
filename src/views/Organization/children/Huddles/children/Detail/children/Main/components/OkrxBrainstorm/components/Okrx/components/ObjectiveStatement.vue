<template>
  <div>
    <input v-model="form.objective_statement" type="text"
      class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your objective here" required>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch } from 'vue';

// lib
import Form from "@/lib/Form";

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

// state
const form: any = ref(new Form({
  objective_statement: null,
  type: 'okr',
}))

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(() => props.okrx.objective_statement, () => {
  form.value.fill(props.okrx)
})
</script>