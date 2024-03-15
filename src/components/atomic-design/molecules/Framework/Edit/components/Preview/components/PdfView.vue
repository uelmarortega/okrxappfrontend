<template>
  <div id="pdf-viewer" class="h-full w-full">
    <!--  -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { File } from '@/types/File';
import PDFObject from 'pdfobject'
import { onMounted, watch, type PropType } from 'vue';

const props = defineProps({
  file: {
    type: Object as PropType<File>,
    required: true
  }
})

onMounted(() => {
  PDFObject.embed(props.file.temporary_url, "#pdf-viewer", {
    height: '100%',
    forceIframe: true,
    pdfOpenParams: {
      view: 'Fit',
    }
  });
})
</script>