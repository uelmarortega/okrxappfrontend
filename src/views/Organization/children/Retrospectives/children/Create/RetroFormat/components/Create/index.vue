<template>
  <div class="flex flex-col">
    <div class="flex">
      <div class="grow">
        <h6 class="font-normal text-gray-900">Custom Format</h6>
        <p class="text-gray-500 mb-3">
          You can build your own retrospective format to fit your team needs
        </p>
      </div>
      <div>
        <button
          type="button"
          class="text-red-500 text-sm font-medium leading-normal rounded-md border border-red-500 px-3 py-1.5 hover:text-white hover:bg-red-500 transition duration-150"
          @click="form.is_using_custom_format = false"
        >
          Switch to ready-to-use formats
        </button>
      </div>
    </div>

    <div class="flex flex-wrap gap-x-6 mt-3">
      <div class="basis-1/4" v-if="!form.custom_retrospective_format.img">
        <div
          class="flex flex-col items-center justify-center border border-gray-300 px-6 py-4 bg-gray-100 rounded-md"
        >
          <label for="image" class="text-gray-700 mb-1">Image</label>
          <p class="text-gray-500 text-center leading-normal">Select an image from our library.</p>

          <div class="mt-5">
            <button
              type="button"
              class="px-3 py-2 text-white bg-primary leading-normal font-normal rounded-md hover:bg-blue-700"
              @click.prevent="chooseRetroFormatImage.show()"
            >
              Select Image
            </button>
          </div>
        </div>
      </div>
      <div class="flex flex-col items-center" v-else>
        <label for="image" class="text-center text-gray-600 mb-1">Image</label>
        <div>
          <component
            :is="form.custom_retrospective_format.img"
            class="w-full border border-gray-100"
          ></component>
        </div>
        <div class="flex gap-x-6 justify-center mt-2">
          <button
            type="button"
            class="text-sm font-medium leading-normal text-primary border-0 bg-transparent hover:underline"
            @click.prevent="chooseRetroFormatImage.show()"
          >
            Change
          </button>
          <button
            type="button"
            class="text-sm font-medium leading-normal text-danger border-0 bg-transparent hover:underline"
            @click.prevent="form.custom_retrospective_format.img = null"
          >
            Remove
          </button>
        </div>
      </div>
      <ChooseImage
        ref="chooseRetroFormatImage"
        @selected="form.custom_retrospective_format.img = $event"
      />
      <div class="grow">
        <div class="flex flex-col gap-y-4">
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal"
              >Name</label
            >
            <FormInput :form="form" field="custom_retrospective_format.name" />
          </div>
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Description
              <span class="text-gray-500 text-sm">(Optional)</span>
            </label>
            <FormTextarea :form="form" field="custom_retrospective_format.description" />
          </div>
        </div>
      </div>
    </div>

    <h6 class="text-gray-900 leading-normal font-normal mt-8 mb-3">Retro Columns</h6>
    <div class="bg-[#f6f7f8] border rounded-md relative grow select-none">
      <div class="w-full h-full absolute">
        <div class="px-4 py-12 absolute">
          <AddColumn />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import AddColumn from './components/AddColumn.vue'
import ChooseImage from './components/ChooseImage.vue'

import { ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const chooseRetroFormatImage = ref(null)
</script>
