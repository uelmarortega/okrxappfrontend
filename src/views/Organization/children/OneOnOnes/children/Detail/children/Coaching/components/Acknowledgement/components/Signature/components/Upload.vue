<template>
  <div class="mb-3 border border-gray-200 rounded  items-center p-2 bg-light text-center">
    <div v-if="!previewUrl && authSignature?.type != 'upload'">
      <div class="text-gray-500 mt-1">
        Note: Better to upload image with white/transparent background
      </div>

      <div class="my-1">
        <input type="file" ref="fileInput" @change="handleFileChange" class="hidden" />
        <Button class="py-[0.5rem] mt-2" @click="openFileImage">
          Select Image
        </Button>
      </div>
    </div>

    <div class="p-2 bg-light rounded text-center preview-container" v-else>
      <!-- NOT UPLOADED YET -->
      <div class="flex justify-center">
        <img v-if="authSignature?.type != 'upload'" :src="previewUrl" alt="Preview" class="preview-image" />
        <img v-if="authSignature?.type == 'upload'" :src="authSignature?.signature" alt="Preview" class="preview-image" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, watchEffect } from 'vue'
import { Button } from 'flowbite-vue'

defineProps({
  authSignature: {
    type: Object,
  },
  activeTab: {
    type: String
  }
})

const fileInput: any = ref(null)
const selectedFile = ref<File | null>(null);
const previewUrl = ref()
const dataURL = ref<string | null>(null);
const emits = defineEmits(['uploadAdded'])

function handleFileChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  const file = (target.files as FileList)[0];

  if (file) {
    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);

    // Read file content as base64 string
    const reader = new FileReader();
    reader.onload = () => {
      dataURL.value = reader.result as string;
    };
    reader.readAsDataURL(file);
  }
}

function openFileImage() {
  fileInput.value.click()
}

function clear() {
  selectedFile.value = null
  previewUrl.value = null
  dataURL.value = null
}

watchEffect(() => {
  if (previewUrl.value) {
    emits("uploadAdded", dataURL.value)
  }
})

defineExpose({
  clear
})
</script>

<style lang="scss" scoped>
.preview-container {
  position: relative;
}

.preview-image {
  max-width: 100%;
  max-height: 90px;
}

.remove-button {
  position: absolute;
  top: 10px;
  right: 10px;
}
</style>
