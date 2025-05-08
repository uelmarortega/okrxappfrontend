<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white dark:bg-black-700 rounded flex">
      <div v-if="file" class="h-full flex grow">
        <div class="flex-1 flex flex-col">
          <div class="flex items-center px-4 py-4">
            <p class="font-bold dark:text-white">
              Upload Video Reel
            </p>
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
          </div>
          <div class="grow relative flex flex-col">
            <div class="border-b dark:border-b-gray-600 flex px-3">
              <div @click="view = 'details'" :class="view == 'details' ? 'text-primary border-b border-primary dark:border-white dark:text-white' : 'dark:text-black-400'"
                class="cursor-pointer py-2 px-3">
                Details
              </div>
              <div @click="view = 'visibility'"
                :class="view == 'visibility' ? 'text-primary border-b border-primary dark:border-white dark:text-white' : 'dark:text-black-400'"
                class="cursor-pointer py-2 px-3">
                Visibility
              </div>
              <div @click="view = 'display'" :class="view == 'display' ? 'text-primary border-b border-primary dark:border-white dark:text-white' : 'dark:text-black-400'"
                class="cursor-pointer py-2 px-3">
                Display
              </div>
            </div>

            <Details v-if="view == 'details'" :form="form" :file="file" />
            <Visibility v-else-if="view == 'visibility'" :form="form" />
            <Display v-else-if="view == 'display'" :form="form" />
          </div>
          <div class="flex p-3 border-t dark:border-t-gray-600">
            <div>
              <button @click="hide" class="p-2 text-gray-500">
                Close
              </button>
            </div>
            <div class="ml-auto flex items-center">
              <div class="text-gray-500 mr-3 dark:text-black-400" v-if="!fileUploaded">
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
        <div class="w-[400px] relative h-[710px] dark:bg-black-600">
          <ReelPreview :file="file" :form="form" />
        </div>
      </div>
      <div v-show="!file" class="grow">
        <div class="flex flex-col h-full">
          <div class="flex items-center px-4 py-4 border-b dark:border-b-gray-600">
            <p class="font-bold dark:text-white">
              Upload Video Reel
            </p>
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
          </div>
          <MediaUploader @file="handleFile" @progress="handleProgress" @uploaded="handleUploaded" :form="form"
            class="h-[500px] grow" />
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import { parseISO } from 'date-fns'

// stores
import { reelStore } from '@/stores/reel/reel'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ReelPreview from './components/ReelPreview/index.vue'
import Details from './components/Details.vue'
import Visibility from './components/Visibility.vue'
import Display from './components/Display.vue'

// relative components
import MediaUploader from './components/MediaUploader.vue'

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  title: null,
  caption: null,
  status: 'published',

  // visibility
  schedule: 'immediate',
  scheduled_at: null,
  scheduled_at_date: null,
  scheduled_at_time: null,

  // display
  enable_caption: true,
  object_fit: 'cover',

  file_details: null,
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
function setSchedule() {
  try {
    form.value.scheduled_at = parseISO(form.value.scheduled_at_date + ' ' + form.value.scheduled_at_time).getTime()
  } catch (e) { console.error(e) }
}
function handleFile(_file: File) {
  file.value = _file
}
function handleProgress(progress: number) {
  uploadProgress.value = Math.round(progress * 100)
}
function handleUploaded() {
  fileUploaded.value = true
}
function submit() {
  setSchedule()

  reelStore().post(form.value)
    .then(() => {
      emits('created')
      hide()
      uploadProgress.value = 0
      fileUploaded.value = false
    })
}

defineExpose({
  show,
  hide
})
</script>
