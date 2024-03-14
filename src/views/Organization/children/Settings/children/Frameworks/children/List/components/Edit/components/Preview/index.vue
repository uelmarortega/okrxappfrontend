<template>
  <div class="preview h-full" v-if="file">
    <ImageView :file="file" v-if="form.type == 'image'" class="rounded" />
    <PdfView :file="file" v-else-if="form.type == 'pdf'" class="rounded" />
    <VideoView :file="file" v-else-if="form.type == 'video'" class="rounded" />
  </div>
</template>
<script setup lang="ts">
// relative components
import type { PropType } from 'vue';

// custom types
import type { File } from '@/types/File';

// relative components
import ImageView from './components/ImageView.vue';
import PdfView from './components/PdfView.vue';
import VideoView from './components/VideoView.vue';

const props = defineProps({
  file: {
    type: Object as PropType<File>,
  },
  form: {
    type: Form,
    required: true
  },
})
</script>
<style lang="scss" scoped>
.preview {
  position: relative;
  width: 400px;
}
</style>