<template>
  <div ref="dropArea" class="flex items-center relative dark:bg-black-700" @drop="handleDrop" @dragover="allowDrop"
    @dragleave="isDraggingOver = false" @click="fileInput?.click()">
    <div class="upload-box mx-auto rounded text-center px-3 py-5">
      <div class="flex">
        <div class="mx-auto relative rounded-full bg-light p-4 w-[90px] h-[90px]">
          <Fa class="absolute-center h-[50px]" :icon="['fal', 'file-arrow-up']" />
        </div>
      </div>
      <br>
      <h6 class="dark:text-white">Drag and drop file to upload.</h6>

      <div class="text-sm text-gray-500 dark:text-black-400">
        Accepts {{ acceptedFileType }}
      </div>
      <br>
      <div>
        <button class="rounded p-2 border dark:text-white">Select File</button>
      </div>
    </div>
    <input @change="handleFile" ref="fileInput" type="file" :accept="acceptedFileType" style="display:none;">

    <transition name="fade">
      <div v-if="isDraggingOver" class="absolute w-full h-full bg-white/60">
        <div class="absolute-center text-center">
          <p>
            <i class="fal fa-2x fa-file-upload"></i>
          </p>
          Drop File Here
        </div>
      </div>
    </transition>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue';

// composables
import { useFileUploader } from '@/composables/utils/File/useFileUploader';
import { useThumbnailGenerator } from '@/composables/utils/File/useThumbnailGenerator';
import { useVideo } from '@/composables/utils/File/useVideo';

const props = defineProps({
  form: {
    type: Form,
    required: true
  },
  acceptedFileType: {
    type: String,
    default: 'image/*,video/mp4,application/pdf'
  },
})

// state
const fileInput = ref<HTMLElement>()
const dropArea = ref<HTMLElement>()
const isDraggingOver = ref(false)

const emits = defineEmits(['progress', 'uploaded', 'file', 'fileDetails', 'thumbnail'])

// methods
function handleFile(evt: any) {
  let files = evt.target.files
  uploadFile(files[0])
}
function allowDrop(evt: DragEvent) {
  evt.preventDefault()
  isDraggingOver.value = true
}
function handleDrop(evt: DragEvent) {
  evt.preventDefault()
  isDraggingOver.value = false
  if (evt.dataTransfer && evt.dataTransfer.files && evt.dataTransfer.files.length) {
    var files = [...evt.dataTransfer.files]

    files = files.filter(i => {
      if (i.type.match(/^image\/(gif|jpe?g|a?png|svg|webp|bmp|vnd\.microsoft\.icon)/i) || i.type.match(/^video\/(mp4)/i) || i.type.match(/^application\/(pdf)/i)) {
        return true
      } else {
        alert('File format not supported.')
      }
    })

    if (files.length > 0) {
      uploadFile(files[0])
    }
  }
}
async function uploadFile(file: File) {
  emits('file', file)
  await emitFileDetails(file)
  await getThumbnail(file)

  useFileUploader().uploadFile(file, {
    progress: (progress: number) => {
      emits('progress', progress)
    }
  })
    .then((res: any) => {
      props.form.file_details = { ...props.form.file_details, file_key: res.key, name: file.name, mime: file.type }
      emits('uploaded', {
        file_key: res.key
      })
    })
}
async function emitFileDetails(file: File) {
  const duration = await getDuration(file)
  emits('fileDetails', {
    duration,
    size: file.size,
    name: file.name,
    mime: file.type,
    _type: useVideo().getFileTypeHumanReadable(file.type)
  })
}
async function getDuration(file: File) {
  const duration = await useVideo().generateVideoDuration(file)
  return duration
}
async function getThumbnail(file: File) {
  // return null if file is image
  if (file.type.match(/^image\//i)) {
    return null
  }

  return new Promise((resolve) => {
    useThumbnailGenerator().generateThumbnail(file)
      .then((blob) => {
        // @ts-ignore
        blob.name = file.name
        useFileUploader().uploadFile(blob)
          .then((res: any) => {
            resolve(res.key)
            emits('thumbnail', res.key)
          })
      })
  })
}
</script>