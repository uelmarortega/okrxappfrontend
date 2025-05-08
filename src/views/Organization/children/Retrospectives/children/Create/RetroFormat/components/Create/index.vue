<template>
  <div class="flex flex-col">
    <div class="flex">
      <div class="grow">
        <h6 class="font-normal text-gray-900 dark:text-white">Custom Format</h6>
        <p class="text-gray-500 mb-3 dark:text-black-400">
          You can build your own retrospective format to fit your team needs
        </p>
      </div>
      <div>
        <button type="button"
          class="text-red-500 text-sm font-medium leading-normal rounded-md border border-red-500 px-3 py-1.5 hover:text-white hover:bg-red-500 transition duration-150"
          @click="form.is_using_custom_format = false">
          Switch to ready-to-use formats
        </button>
      </div>
    </div>

    <div class="flex flex-wrap gap-x-6 mt-3">
      <div class="basis-1/4" v-if="!form.custom_retrospective_format_img">
        <div class="flex flex-col items-center justify-center border border-gray-300 px-6 py-4 bg-gray-100 rounded-md dark:bg-black-600 dark:border-gray-600">
          <label for="image" class="text-gray-700 mb-1 dark:text-black-400">Image</label>
          <p class="text-gray-500 text-center leading-normal dark:text-black-400">Select an image from our library.</p>

          <div class="mt-5">
            <button type="button"
              class="px-3 py-2 text-white bg-primary leading-normal font-normal rounded-md hover:bg-blue-700 focus:outline-none"
              @click.prevent="chooseRetroFormatImage?.show()">
              Select Image
            </button>
          </div>
        </div>
      </div>
      <div class="flex flex-col items-center" v-else>
        <label for="image" class="text-center text-gray-600 mb-1 dark:text-black-400">Image</label>
        <div>
          <img :src="`${form.custom_retrospective_format_img}`" class="w-full border border-gray-100 dark:border-gray-600" />
        </div>
        <div class="flex gap-x-6 justify-center mt-2">
          <button type="button"
            class="text-sm font-medium leading-normal text-primary border-0 bg-transparent hover:underline dark:text-white"
            @click.prevent="chooseRetroFormatImage?.show()">
            Change
          </button>
          <button type="button"
            class="text-sm font-medium leading-normal text-danger border-0 bg-transparent hover:underline"
            @click.prevent="form.custom_retrospective_format_img = null">
            Remove
          </button>
        </div>
      </div>
      <ChooseImage ref="chooseRetroFormatImage" :retro-formats="form.templates" @selected="form.custom_retrospective_format_img = $event" />
      <div class="grow">
        <div class="flex flex-col gap-y-4">
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Name</label>
            <FormInput :form="form" field="custom_retrospective_format_name" />
          </div>
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Description
              <span class="text-gray-500 text-sm">(Optional)</span>
            </label>
            <FormTextarea :form="form" field="custom_retrospective_format_description" />
          </div>
        </div>
      </div>
    </div>

    <h6 class="text-gray-900 leading-normal font-normal mt-8 mb-3 dark:text-black-400">Retro Columns</h6>
    <div class="bg-[#f6f7f8] border rounded-md relative grow select-none dark:bg-black-700/50 dark:border-gray-600"
      :class="[form.errors.has('custom_retrospective_format_retrospective_tabs') ? 'border-red-500' : '']">
      <div class="w-full h-full absolute">
        <div class="w-full h-full absolute overflow-x-auto">
          <div class="px-4 py-12 absolute whitespace-nowrap">
            <Column :columns="form.custom_retrospective_format_retrospective_tabs" :form="form" @removed="handleRemoveColumn"
              @edited="handleEditColumn" />

            <div class="align-middle cursor-pointer" @click="addColumnModal?.show()"
              v-if="form.custom_retrospective_format_retrospective_tabs.length == 0">
              <div
                class="flex items-center justify-center px-3 py-2 bg-[#2d96ff12] w-[300px] h-[100px] rounded-md border border-primary border-dashed text-primary hover:bg-primary hover:text-white dark:bg-black-600 dark:text-white dark:border-gray-600">
                <div class="mr-3">
                  <Fa :icon="['fal', 'plus']" size="2xl" />
                </div>
                <div>
                  <h5 class="mb-0 line-clamp-2 text-lg font-semibold">Add Column</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute right-4 bottom-5" v-if="form.custom_retrospective_format_retrospective_tabs.length">
          <button type="button"
            class="px-3 py-2 text-white bg-primary leading-normal font-normal rounded-md hover:bg-blue-700 focus:outline-none"
            @click.prevent="addColumnModal?.show()">
            <span class="mr-1">
              <Fa :icon="['fal', 'plus']" />
            </span>
            Add Column
          </button>
        </div>
      </div>
      <ColumnModal ref="addColumnModal" :form="newForm" :templates="form.templates" title="Add Column" @submit="handleCreatedColumn" />
    </div>
    <HasError :form="form" field="custom_retrospective_format_retrospective_tabs" />
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import Column from './components/Column.vue'
import ColumnModal from './components/ColumnModal.vue'
import ChooseImage from './components/ChooseImage.vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

//vue
import { ref } from 'vue'

//types
interface ColumnType {
  temp_id: string
  name: string,
  description: string,
  img: string
}

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const chooseRetroFormatImage = ref<typeof ChooseImage | null>(null)
const addColumnModal = ref<typeof ColumnModal | null>(null)
const newForm = ref(new Form({ img: '', name: '', description: '' }))

function handleCreatedColumn(column: ColumnType) {
  props.form.custom_retrospective_format_retrospective_tabs.push({
    temp_id: new Date().getTime(),
    name: column.name,
    description: column.description,
    img: column.img,
    order: props.form.custom_retrospective_format_retrospective_tabs.length + 1
  })

  props.form.errors.clear('custom_retrospective_format_retrospective_tabs')
}

function handleRemoveColumn(temp_id: number) {
  props.form.custom_retrospective_format_retrospective_tabs =
    props.form.custom_retrospective_format_retrospective_tabs.filter((i: { temp_id: number }) => i.temp_id != temp_id)
}

function handleEditColumn(column: ColumnType) {
  props.form.custom_retrospective_format_retrospective_tabs =
    props.form.custom_retrospective_format_retrospective_tabs.map((tab: { temp_id: string }) => {
      return tab.temp_id == column.temp_id ? { ...tab, ...column } : tab
    })
}
</script>
