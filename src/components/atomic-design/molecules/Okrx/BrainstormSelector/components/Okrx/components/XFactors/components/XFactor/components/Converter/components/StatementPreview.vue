<template>
  <div
    v-if="fullNamePreview"
    v-html="fullNamePreview"
    class="rounded bg-gray-100 dark:bg-black-700 text-primary dark:text-white p-3 text-center font-semibold text-lg"
  ></div>
  <div v-else class="rounded bg-gray-100 text-gray-500 p-3 text-center dark:text-black-400 dark:bg-black-700">
    XFactor Statement Preview
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

import useFullNamePreview from '@/composables/utils/Okrx/Lead/useFullNamePreview'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// computed
const fullNamePreview = computed(() => {
  return useFullNamePreview().getFullNamePreview(props.form)
})
</script>
