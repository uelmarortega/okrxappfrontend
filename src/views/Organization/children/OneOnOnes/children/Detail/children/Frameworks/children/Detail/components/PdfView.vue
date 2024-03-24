<template>
  <div id="pdf-viewer">
    <!--  -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import PDFObject from 'pdfobject'
import { computed, onMounted, type PropType } from 'vue';

// custom types
import type { Framework } from '@/types/Framework/Framework';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  }
})

// computed
const file = computed(() => props.framework.files[0])

onMounted(() => {
  PDFObject.embed(file.value?.temporary_url, "#pdf-viewer", {
    height: '600px',
    forceIframe: true,
    pdfOpenParams: {
      view: 'FitV',
    }
  });
})
</script>