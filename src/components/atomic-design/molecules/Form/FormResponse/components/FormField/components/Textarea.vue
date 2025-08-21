<template>
  <div>
    <div class="rounded border p-4 bg-gray-100 dark:bg-black-600 dark:border-gray-600 dark:text-white prose prose-sm prose-p:m-0 prose-li:m-0" v-html="response"></div>
  </div>
</template>
<script setup lang="ts">
// common components
import { type PropType, computed } from 'vue'

const props = defineProps({
  field: {
    type: Object,
    required: true
  },
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// computed
const response = computed(() => (props.form.value || '').replace(/[\n\r]/g, '<br/>'))
</script>
