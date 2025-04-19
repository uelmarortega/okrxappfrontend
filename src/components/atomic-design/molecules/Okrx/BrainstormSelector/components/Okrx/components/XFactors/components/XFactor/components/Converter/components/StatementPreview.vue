<template>
  <div
    v-if="fullNamePreview"
    v-html="fullNamePreview"
    class="rounded bg-gray-100 text-primary p-3 text-center font-semibold text-lg"
  ></div>
  <div v-else class="rounded bg-gray-100 text-gray-500 p-3 text-center dark:text-black-400 dark:bg-black-800/50">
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
