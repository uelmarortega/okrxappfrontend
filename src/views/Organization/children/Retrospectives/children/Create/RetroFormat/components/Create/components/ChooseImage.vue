<template>
  <Modal ref="modal">
    <div class="w-[800px]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md dark:border-b-gray-600 dark:bg-black-700">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-black-400">Choose Image</h1>
        </div>
        <div>
          <button type="button" class="outline-none focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white p-6 rounded-b-md dark:bg-black-700">
        <div class="flex items-center justify-center pb-4" v-if="selectedImage">
          <img :src="`${selectedImage}`" class="w-[200px] h-[200px]" />
        </div>
        <div class="grid grid-cols-6 gap-4">
          <div
            class="flex flex-wrap items-start justify-center gap-x-1 pl-1 pr-4 py-2 rounded-md border border-gray-300 cursor-pointer transition duration-150 dark:border-gray-600"
            :class="[image === selectedImage ? 'bg-primary' : '']"
            v-for="(image, index) in images"
            :key="index"
            @click="selectedImage = image"
          >
            <div>
              <input
                class="rounded-full focus:ring-offset-0 hover:border dark:bg-black-600"
                :class="[
                  image === selectedImage ? 'border border-white ring-2 bg-white text-indigo-800' : ''
                ]"
                type="checkbox"
                :checked="image === selectedImage"
                :value="image"
                @change="selectedImage = image"
              />
            </div>
            <div>
              <img :src="`${image}`" class="w-[50px] h-[50px]" />
            </div>
          </div>
        </div>

        <div class="text-center mt-5 mb-3">
          <button
            @click.prevent="handleClick"
            type="button"
            class="text-md rounded-2xl text-white bg-primary px-3 py-1 hover:bg-blue-700"
          >
            Okay
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import Modal from '@/components/atomic-design/molecules/Modal.vue'

import { computed, ref, type PropType } from 'vue'

const modal = ref<typeof Modal | null>(null)
const selectedImage = ref('')

//type
type RetroFormatTemplate = {
  name: string,
  description: string,
  img: string
  tabs: Array<{name: string, description: string, img: string, placeholder: string}>
}

const props = defineProps({
  retroFormats: {
    type: Array as PropType<Array<RetroFormatTemplate>>,
    required: true
  }
})

const emit = defineEmits(['selected'])

const images = computed(() => {
  let images = props.retroFormats.filter((i) => i.img).map((i) => i.img)

  props.retroFormats.map((format) => {
    format.tabs.map((tab) => {
      if (tab.img) {
        images.push(tab.img)
      }
    })
  })

  return images
})

function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

function handleClick() {
  emit('selected', selectedImage.value)
  hide()
}

defineExpose({
  show
})
</script>
