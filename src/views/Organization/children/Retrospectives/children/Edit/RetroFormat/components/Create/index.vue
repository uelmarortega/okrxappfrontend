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
          @click="handleSwitchFormat">
          Switch to ready-to-use formats
        </button>
      </div>
    </div>

    <div class="flex flex-wrap gap-x-6 mt-3">
      <div class="basis-1/4" v-if="!form.retrospective_format.img">
        <div class="flex flex-col items-center justify-center border border-gray-300 px-6 py-4 bg-gray-100 rounded-md dark:border-gray-600">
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
          <img :src="`${form.retrospective_format.img}`" class="w-full border border-gray-100 dark:border-gray-600" />
        </div>
        <div class="flex gap-x-6 justify-center mt-2">
          <button type="button"
            class="text-sm font-medium leading-normal text-primary border-0 bg-transparent hover:underline dark:text-white"
            @click.prevent="chooseRetroFormatImage?.show()">
            Change
          </button>
          <button type="button"
            class="text-sm font-medium leading-normal text-danger border-0 bg-transparent hover:underline"
            @click.prevent="handleRemoveImage">
            Remove
          </button>
        </div>
      </div>
      <ChooseImage ref="chooseRetroFormatImage" :retroFormats="form.templates" @selected="handleSelectedImage" />
      <div class="grow">
        <div class="flex flex-col gap-y-4">
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Name</label>
            <FormInput :form="form" field="custom_retrospective_format_name" @input="handleEditedName" />
          </div>
          <div class="space-y-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Description
              <span class="text-gray-500 text-sm dark:text-black-400">(Optional)</span>
            </label>
            <FormTextarea :form="form" field="custom_retrospective_format_description" @input="handleEditedDescription" />
          </div>
        </div>
      </div>
    </div>

    <h6 class="text-gray-900 leading-normal font-normal mt-8 mb-3 dark:text-black-400">Retro Columns</h6>
    <div class="bg-[#f6f7f8] border rounded-md relative grow select-none dark:bg-black-700/50 dark:border-gray-600">
      <div class="w-full h-full absolute">
        <div class="w-full h-full absolute overflow-x-auto">
          <div class="px-4 py-12 absolute whitespace-nowrap">
            <Column :columns="form.retrospective_format.retrospective_tabs" :form="form" @removed="handleRemoveColumn"
              @edited="handleEditColumn" @sorted="handleSortedColumn" />

            <div class="align-middle cursor-pointer" @click="addColumnModal?.show()"
              v-if="form.retrospective_format.retrospective_tabs.length == 0">
              <div
                class="flex items-center justify-center px-3 py-2 bg-[#2d96ff12] w-[300px] h-[100px] rounded-md border border-primary border-dashed text-primary hover:bg-primary hover:text-white">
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
        <div class="absolute right-4 bottom-[1.2rem]" v-if="form.retrospective_format.retrospective_tabs.length">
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
  </div>
</template>

<script setup lang="ts">
//components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import Column from './components/Column.vue'
import ColumnModal from './components/ColumnModal.vue'
import ChooseImage from './components/ChooseImage.vue'

//dependencies
import Form from '@/lib/Form'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'

//store
import { retrospectiveTabStore } from '@/stores/retrospective/retrospective_tab'
import { retrospectiveFormatStore } from '@/stores/retrospective/retrospective_format'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

//types
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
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

const route = useRoute()
const chooseRetroFormatImage = ref<typeof ChooseImage | null>(null)
const addColumnModal = ref<typeof ColumnModal | null>(null)
const newForm = ref(new Form({ image: null, name: null, description: null }))

//functions
const handleEditedName = useDebounceFn((name: string) => {
  updateRetroFormatDetails({ name }, 'Custom retro format name updated')
}, 700)

const handleEditedDescription = useDebounceFn((description: string) => {
  updateRetroFormatDetails({ description }, 'Custom retro format description updated')
}, 700)

function handleSelectedImage(img: string) {
  updateRetroFormatDetails({ img }, 'Custom retro format image updated')
  props.form.retrospective_format.img = img
}

function handleRemoveImage() {
  updateRetroFormatDetails({ img: null }, 'Custom retro format image removed')
  props.form.retrospective_format.img = null
}

function handleCreatedColumn(column: ColumnType) {
  retrospectiveTabStore()
    .post(new Form({
      retrospective_format_id: props.form.retrospective_format.retrospective_format_id,
      order: props.form.retrospective_format.retrospective_tabs.length + 1,
      ...column
    })
    )
    .then((result: any) => {
      props.form.retrospective_format.retrospective_tabs.push({ ...result })
    })
    .catch(error => console.error(error))
}

function handleRemoveColumn(retrospective_tab_id: number) {
  retrospectiveTabStore()
    .delete(retrospective_tab_id)
    .then(() => {
      props.form.retrospective_format.retrospective_tabs =
        props.form.retrospective_format.retrospective_tabs.filter((i: { retrospective_tab_id: number }) => i.retrospective_tab_id != retrospective_tab_id)
    })
    .catch(error => console.error(error))
}

function handleEditColumn(column: RetrospectiveTab) {
  retrospectiveTabStore()
    .patch(
      column.retrospective_tab_id,
      new Form(((({ name, description, img }) => ({ name, description, img }))(column)))
    )
    .then(() => {
      props.form.retrospective_format.retrospective_tabs =
        props.form.retrospective_format.retrospective_tabs.map((tab: { retrospective_tab_id: string }) => {
          return Number(tab.retrospective_tab_id) == column.retrospective_tab_id ? { ...tab, ...column } : tab
        })
    })
    .catch(error => console.error(error))
}

function handleSortedColumn(columns: Array<RetrospectiveTab>) {
  let re_sorted = columns.map((column: RetrospectiveTab, index: number) => ({
    ...column,
    order: index + 1,
  }))

  retrospectiveTabStore().sort({
    sort_data: re_sorted
  }).then(() => {
    props.form.retrospective_format.retrospective_tabs = props.form.retrospective_format.retrospective_tabs.map((i: RetrospectiveTab) => {
      let new_sorted = re_sorted.find((y) => y.retrospective_tab_id === i.retrospective_tab_id)
      return new_sorted ? { ...i, order: new_sorted.order } : { ...i }
    })
  })
}

function handleSwitchFormat() {
  Swal.fire({
    title: 'Switch to using a ready-to-use format?',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      updateRetroDetails({ is_using_custom_format: false }, 'Switched to ready to use format')
      props.form.is_using_custom_format = false
      Swal.close()
    }
  })
}

function updateRetroDetails(details: {}, message: string) {
  retrospectiveStore()
    .patch(
      Number(route.params.retrospective_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}

function updateRetroFormatDetails(details: {}, message: string) {
  retrospectiveFormatStore()
    .patch(
      Number(props.form.retrospective_format.retrospective_format_id),
      new Form({ ...details })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Something went wrong.', {
        position: 'top-right',
      })
    })
}
</script>
