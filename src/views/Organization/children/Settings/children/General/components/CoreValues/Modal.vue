<template>
  <Modal ref="modal">
    <div class="w-[900px]">
      <div class="bg-gray-50 dark:bg-black-700 dark:border-b dark:border-b-gray-600 p-4 flex justify-between items-center rounded-t-md">
        <div>
          <h1 class="text-gray-700 dark:text-white text-md font-medium leading-normal capitalize">
            Edit Company Value
          </h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none mr-3 dark:text-black-400" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white dark:bg-black-700 rounded-b-md">
        <div class="min-h-[300px] px-3 pt-4">
          <div class="space-y-1 mb-5">
            <label for="core_value_title" class="text-gray-800 dark:text-black-400 text-base font-bold">Title</label>
            <Input ref="titleRef" id="core_value_title" v-model="selectCoreValueForm.title" />
            <HasError :form="selectCoreValueForm" field="title" />
          </div>
          <div class="space-y-1 mb-5">
            <label for="core_value_description" class="text-gray-800 dark:text-black-400 text-base font-bold">Description</label>
            <TipTapEditor v-model="selectCoreValueForm.description" placeholder="Description..." height="h-48"
              class="mb-5" hideFooter />
          </div>
        </div>
        <div class="flex px-6 pb-4 pt-0">
          <div class="ml-auto space-x-3">
            <button type="button" @click="save" :disabled="selectCoreValueForm.busy"
              class="px-3 py-2 rounded-2xl text-white text-sm bg-green-500 hover:bg-green-800 disabled:bg-green-300">
              <spinner class="inline-block mr-2" v-if="selectCoreValueForm.busy" />
              Submit
            </button>
            <button type="button" class="px-3 py-2 rounded-2xl text-gray-700 text-sm bg-gray-100 hover:bg-gray-200"
              @click="hide">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
//components
import Input from '@/components/atomic-design/atoms/Input.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import TipTapEditor from '@/components/TipTap/index.vue'
import { Spinner } from 'flowbite-vue'
// @ts-ignore
import { HasError } from 'vform/src/components/tailwind'

//utils
import { nextTick, ref } from 'vue';

//store
import { coreValueStore } from '@/stores/core_value/core_value'

//types
import type { CoreValue } from '@/types/CoreValue/CoreValue'
interface Count { count: number }
type CoreValueWithCount = CoreValue & Count

const emit = defineEmits(['updatedCoreValue'])

const titleRef = ref<typeof Input>()
const modal = ref<typeof Modal>()
const selectCoreValueForm = ref(new Form({
  core_value_id: null,
  title: '',
  description: '',
  sort: 0
}))

function selectedCoreValue(coreValue: CoreValueWithCount) {
  if (coreValue) {
    selectCoreValueForm.value.update({
      core_value_id: coreValue.core_value_id,
      title: coreValue.title,
      description: coreValue.description,
      sort: coreValue.core_value_id ? coreValue.sort : coreValue.count + 1,
    })
  }
}

function save() {
  let store = coreValueStore()
  let isUpdating = selectCoreValueForm.value.core_value_id ? true : false;

  if (isUpdating) {
    store.patch(selectCoreValueForm.value.core_value_id, selectCoreValueForm.value)
      .then(() => {
        emit('updatedCoreValue', { ...selectCoreValueForm.value, is_updated: true });
        toast.success('Organization core value updated.', {
          position: 'top-right',
        })
        hide()
      })
      .catch((error) => {
        console.error('Update failed:', error);
      });
  } else {
    store.post(selectCoreValueForm.value)
      .then((responseData: any) => {
        emit('updatedCoreValue', { ...responseData, is_updated: false });
        toast.success('Organization core value created.', {
          position: 'top-right',
        })
        hide()
      })
      .catch((error) => {
        console.error('Create failed:', error);
      });
  }
}

function show() {
  modal.value?.show()

  nextTick(() => {
    titleRef.value?.focus()
  })
}

function hide() {
  modal.value?.hide()
}

defineExpose({
  selectedCoreValue,
  show,
  hide,
})
</script>