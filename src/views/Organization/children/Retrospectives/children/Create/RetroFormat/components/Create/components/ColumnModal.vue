<template>
  <Modal ref="modal">
    <div class="w-[500px]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t-md dark:bg-black-700 dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ title }}</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white p-6 rounded-b-md dark:bg-black-700">
        <div class="flex flex-col items-center justify-center w-full">
          <div class="flex flex-col items-center justify-center" v-if="!form.img">
            <label for="image" class="text-gray-700 mb-1 dark:text-black-400">Image</label>
            <p class="text-gray-500 text-center leading-normal dark:text-black-400">
              Select an image from our library.
            </p>

            <div class="mt-5">
              <button type="button"
                class="px-3 py-2 text-white bg-primary leading-normal font-normal rounded-md hover:bg-blue-700 focus:outline-none"
                @click.prevent="chooseRetroFormatImage?.show()">
                Select Image
              </button>
            </div>
          </div>
          <div class="flex flex-col items-center" v-else>
            <label for="image" class="text-center text-gray-600 mb-1 dark:text-black-400">Image</label>
            <div>
              <img :src="`${form.img}`" class="w-full border border-gray-100 dark:border-gray-600" />
            </div>
            <div class="flex gap-x-6 justify-center mt-2">
              <button type="button"
                class="text-sm font-medium leading-normal text-primary border-0 bg-transparent hover:underline dark:text-white"
                @click.prevent="chooseRetroFormatImage?.show()">
                Change
              </button>
              <button type="button"
                class="text-sm font-medium leading-normal text-danger border-0 bg-transparent hover:underline"
                @click.prevent="form.img = null">
                Remove
              </button>
            </div>
          </div>
          <ChooseImage ref="chooseRetroFormatImage" :retro-formats="templates" @selected="form.img = $event" />
          <div class="flex flex-col gap-y-4 w-full">
            <div class="space-y-2">
              <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Name</label>
              <FormInput :form="form" field="name" />
            </div>
            <div class="space-y-2">
              <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
                Description
              </label>
              <FormTextarea :form="form" field="description" />
            </div>
            <div class="text-center mt-5 mb-3">
              <button @click.prevent="handleClick" type="button"
                class="text-normal rounded-2xl text-white bg-primary px-3 py-1.5 hover:bg-blue-700">
                Okay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import ChooseImage from './ChooseImage.vue'

//vue
import { ref, type PropType } from 'vue'

//type
type RetroFormatTemplate = {
  name: string,
  description: string,
  img: string
  tabs: Array<{ name: string, description: string, img: string, placeholder: string }>
}

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  templates: {
    type: Array as PropType<Array<RetroFormatTemplate>>,
    required: true
  },
})

const emit = defineEmits(['created', 'submit'])

const modal = ref<typeof Modal | null>(null)
const chooseRetroFormatImage = ref<typeof ChooseImage | null>(null)

function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

function validateFields() {
  let valid = true
  let errors: any = {}

  if (!props.form.name) {
    valid = false
    errors.name = 'Name is required.'
  }

  if (!props.form.description) {
    valid = false
    errors.description = 'Description is required.'
  }
  
  props.form.errors.set(errors)

  return valid
}

function handleClick() {
  if (!validateFields()) {
    return
  }

  emit('submit', { ...props.form })
  hide()
  props.form.reset()
}

defineExpose({
  show
})
</script>
