<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white dark:bg-black-600 rounded flex">
      <div v-if="file" class="h-full flex grow">
        <div class="flex-1 flex flex-col">
          <div class="flex items-center px-4 py-4 border-b dark:border-b-gray-600">
            <p class="font-bold dark:text-white">
              Create Framework
            </p>
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
          </div>
          <div class="grow relative flex flex-col">
            <Details :form="form" :file="file" :oneOnOne="oneOnOne" />
          </div>
          <div class="flex p-3 border-t dark:border-t-gray-600">
            <div>
              <button @click="hide" class="p-2 text-gray-500">
                Cancel
              </button>
            </div>
            <div class="ml-auto flex items-center">
              <div class="text-gray-500 mr-3" v-if="!fileUploaded">
                <Spinner color="purple" v-if="form.busy" class="mr-3" />
                <span v-if="uploadProgress < 100"> {{ uploadProgress }}% - Uploading Video...</span>
                <span v-else> Processing Video...</span>
              </div>
              <Button class="py-[0.5rem]" :disabled="form.busy || !fileUploaded" @click="submit">
                <div class="flex">
                  <Spinner color="purple" v-if="form.busy" class="mr-3" />
                  Save
                </div>
              </Button>
            </div>
          </div>
        </div>
        <div class="w-[400px]">
          <Preview :file="file" :form="form" />
        </div>
      </div>
      <div v-show="!file" class="grow rounded">
        <div class="flex flex-col h-full">
          <div class="flex rounded-t items-center px-4 py-4 border-b dark:bg-black-600 dark:border-b-gray-600">
            <p class="font-bold dark:text-white">
              Upload Framework
            </p>
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
          </div>
          <MediaUploader @file="handleFile" @fileDetails="handleFileDetails" @thumbnail="handleThumbnail"
            @progress="handleProgress" @uploaded="handleUploaded" :form="form" class="h-[500px] grow" />
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { frameworkStore } from '@/stores/framework/framework'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Preview from './components/Preview/index.vue'
import Details from './components/Details.vue'

// relative components
import MediaUploader from './components/MediaUploader.vue'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
  },
})

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  one_on_one_id: null,
  title: null,
  description: null,
  type: 'image',
  visibility: 'public',
  file_details: null,
  one_on_one_ids: [],
  eager_loads: [
    'oneOnOnes'
  ],
}))
const view = ref<'details' | 'visibility' | 'display'>('details')
const uploadProgress = ref(0)
const file = ref<File | null>(null)
const fileUploaded = ref(false)
const emits = defineEmits(['created'])

// methods
function show() {
  if (modal.value) {
    view.value = 'details'
    form.value.reset()
    file.value = null
    uploadProgress.value = 0
    fileUploaded.value = false
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function handleFile(_file: File) {
  file.value = _file
}
function handleProgress(progress: number) {
  uploadProgress.value = Math.round(progress * 100)
}
function handleUploaded(data: any) {
  fileUploaded.value = true
  form.value.file_key = data.file_key
}
function submit() {
  frameworkStore().post(form.value)
    .then(() => {
      emits('created')
      hide()
      uploadProgress.value = 0
      fileUploaded.value = false
    })
}
function handleFileDetails(data: any) {
  form.value.file_details = data
  form.value.type = data._type
  form.value.file_key = data.file_key
}
function handleThumbnail(thumbnail: string) {
  form.value.file_details.thumbnail_file_key = thumbnail
}

defineExpose({
  show,
  hide
})
</script>
