<template>
  <div class="group relative min-h-[150px] rounded border border-gray-300 px-3 py-2 hover:bg-[#f3f4f7] hover:opacity-100 dark:text-white dark:bg-black-600 dark:border-gray-600">
    <div v-if="text">
      <div
        class="absolute top-4 right-4 opacity-0 transform translate-x-[20px] transition duration-200 ease-in-out group-hover:opacity-100 group-hover:translate-x-0">
        <button type="button" @click="openEditTextModal"
          class="border border-gray-300 bg-white rounded-full flex items-center justify-center p-1.5 dark:text-white dark:bg-black-600">
          <Fa :icon="['fal', 'pen']" />
        </button>
      </div>
      <div v-html="text"></div>
    </div>
    <div v-else>
      <button type="button" @click="openEditTextModal"
        class="capitalize flex items-center justify-center px-2 py-1 text-gray-700 font-normal border-none outline-none ring-0 dark:text-white dark:bg-black-600">
        <Fa :icon="['fal', 'pen']" class="mr-3" />
        Write your company {{ placeholder }}
      </button>
    </div>
  </div>
  <Modal ref="modal">
    <div class="w-[900px]">
      <div class="bg-gray-50 dark:bg-black-600 p-4 flex justify-between items-center rounded-t-md">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal capitalize dark:text-white dark:bg-black-600">
            Company {{ placeholder }}
          </h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white dark:bg-black-600 rounded-b-md">
        <div class="min-h-[300px]">
          <TipTapEditor v-model="computedText" placeholder="Description..." height="h-48" class="mb-5 !rounded-none" hideFooter />
          <div class="flex px-6 pb-4 pt-0">
            <div class="ml-auto space-x-3">
              <button type="button" @click="save" :disabled="form.busy"
                class="px-3 py-2 rounded-2xl text-white text-sm bg-green-500 hover:bg-green-800 disabled:bg-green-300">
                <spinner class="inline-block mr-2" v-if="form.busy" />
                Submit
              </button>
              <button type="button" @click="hide"
                class="px-3 py-2 rounded-2xl text-gray-700 text-sm bg-gray-100 hover:bg-gray-200">
                Cancel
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
import TipTapEditor from '@/components/TipTap/index.vue'
import { Spinner } from 'flowbite-vue'

//utils
import { computed, ref } from 'vue'

//store
import { organizationProfileStore } from '@/stores/organization/organization_profile'

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  placeholder: {
    type: String,
    required: true
  },
})

const emit = defineEmits(['updatedValue'])

const form = ref(new Form())

const modal = ref<typeof Modal>()
const computedText = computed({
  get() {
    return props.text
  },
  set(text) {
    form.value[props.placeholder] = text
  }
})

function openEditTextModal() {
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

function save() {
  organizationProfileStore()
    .post(form.value)
    .then(() => {
      emit('updatedValue', form.value[props.placeholder])
      toast.success(`Organization ${props.placeholder} updated.`, {
        position: 'top-right',
      })
      hide()
    })
    .catch(() => {
      toast.error(`Failed to update ${props.placeholder}.`, {
        position: 'top-right',
      })
    })
}
</script>