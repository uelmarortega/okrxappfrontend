<template>
  <div id="pdf-viewer" class="h-full w-full">
    <!--  -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import PDFObject from 'pdfobject'
import { ref, watch, type PropType } from 'vue';

const props = defineProps({
  file: {
    type: Object as PropType<File>,
    required: true
  }
})

// refs
const dataURL = ref()

watch(() => props.file, () => {
  const reader = new FileReader();
  reader.readAsDataURL(props.file);
  reader.onload = () => {
    dataURL.value = reader.result

    PDFObject.embed(dataURL.value, "#pdf-viewer", {
      height: '100%',
      forceIframe: true,
      pdfOpenParams: {
        view: 'Fit',
      }
    });
  };
}, { immediate: true })
</script>