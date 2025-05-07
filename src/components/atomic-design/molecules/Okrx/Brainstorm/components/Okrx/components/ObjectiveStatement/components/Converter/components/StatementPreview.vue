<template>
  <div class="rounded bg-gray-100 text-gray-500 p-3 text-center dark:bg-gray-700 dark:text-white" v-if="!fullNamePreview">No KR1 Statement Preview</div>
  <div class="rounded bg-gray-100 text-primary p-3 text-center dark:bg-gray-700 dark:text-white" v-else v-html="fullNamePreview"></div>
</template>
<script setup lang="ts">
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview';
import { computed, type PropType } from 'vue';

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  }
})

// computed
const fullNamePreview = computed(() => useFullNamePreview().getFullNamePreview(props.form))
</script>