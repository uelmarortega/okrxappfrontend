<template>
  <div class="relative">
    <input :class="inputClass" v-model="form.objective_statement" type="text" @change="submit"
      @keydown.enter="$emit('showKeyResult')"
      class="bg-transparent border-0 border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="Type your Objective here" required>
    <div class="options absolute right-[10px] top-[50%] translate-y-[-50%]">
      <div v-if="showConvertButton">
        Convert
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue';

// lib
import Form from "@/lib/Form";

// store
import { okrxStore } from '@/stores/okrx/okrx';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
  inputClass: {
    type: String,
    default: ''
  },
})

defineEmits(['showKeyResult'])

// state
const form: any = ref(new Form({
  objective_statement: null,
  type: 'okr',
}))

// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const paddingRight = computed(() => {
  // 
})

// functions
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(() => props.okrx.objective_statement, () => {
  form.value.fill(props.okrx)
})
</script>