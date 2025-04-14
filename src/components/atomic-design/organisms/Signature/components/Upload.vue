<template>
  <div class="mb-3 border border-gray-200 rounded  items-center p-2 bg-light text-center dark:bg-black-800 dark:border-gray-600">
    <div v-if="!previewUrl && authSignature?.type != 'upload' && !currentUploaded">
      <div class="text-gray-500 mt-1 dark:text-black-400">
        Note: Better to upload image with white/transparent background
      </div>

      <div class="my-1">
        <input type="file" ref="fileInput" @change="handleFileChange" class="hidden" accept=".jpg, .jpeg, .png" />
        <Button class="py-[0.5rem] mt-2" @click="openFileImage">
          Select Image
        </Button>
      </div>
    </div>

    <div class="p-2 bg-light rounded text-center preview-container dark:bg-black-600"
      v-else-if="currentUploaded || authSignature?.signature">
      <!-- NOT UPLOADED YET -->
      <div class="flex justify-center">
        <img v-if="authSignature?.type != 'upload'" :src="previewUrl || currentUploaded" alt="Preview"
          class="preview-image" />
        <img v-if="authSignature?.type == 'upload'" :src="authSignature?.signature" alt="Preview"
          class="preview-image" />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, watchEffect } from 'vue'
import { Button } from 'flowbite-vue'

// store
import { userSignatureStore } from '@/stores/user_signature/user_signature'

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

const maxSize = 2 * 1024 * 1024; // 2MB
const maxWidth = 1920;
const maxHeight = 1080;

const currentUploaded = computed(() => userSignatureStore().currentImgUploaded)

function validateFile(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    if (!file.type.match('image/jpeg') && !file.type.match('image/png')) {
      toast.error('File type not supported. Please upload a JPG or PNG image.', {
        position: 'top-right',
      })
      clearFileInput()
      return resolve(false);
    }
    if (file.size > maxSize) {
      toast.error('File size exceeds 2MB limit', {
        position: 'top-right',
      })
      clearFileInput()
      return resolve(false);
    }

    const img = new Image();
    img.onload = () => {
      if (img.width > maxWidth || img.height > maxHeight) {
        toast.error('Image dimensions exceed 1920x1080 limit', {
          position: 'top-right',
        })
        clearFileInput()
        return resolve(false);
      }
      resolve(true);
    };
    img.src = URL.createObjectURL(file);
  });
}


async function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const file = (target.files as FileList)[0];

  if (file && await validateFile(file)) {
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

function clearFileInput() {
  if (fileInput.value) {
    fileInput.value.value = "";
  }
  clear();
}

function clear() {
  selectedFile.value = null
  previewUrl.value = null
  dataURL.value = null
  userSignatureStore().currentImgUploaded = null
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
