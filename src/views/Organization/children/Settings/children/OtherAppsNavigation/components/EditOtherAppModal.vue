<template>
  <Modal ref="modal" title="">
    <div class="bg-white dark:bg-black-700 rounded w-[500px]">
      <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
        <p class="font-semibold text-gray-900 dark:text-white">Edit App</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-gray-600" @click="hide" />
      </div>

      <div class="p-4 space-y-2">
        <div>
          <label for="name" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            Name
          </label>
          <FormInput id="name" :form="form" placeholder="Enter app name" field="name" />
        </div>
        <div>
          <label for="description" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            Description
          </label>
          <FormTextarea inputClass="+text-sm" :form="form" field="description"
            placeholder="Enter short description" />
        </div>
        <div>
          <label for="url" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            URL
          </label>
          <FormInput id="url" :form="form" placeholder="https://example.com" field="url" />
        </div>
        <div>
          <label for="icon" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            Icon URL
          </label>
          <FormInput id="icon" :form="form" placeholder="https://example.com/icon.png" field="icon" />
        </div>
      </div>
      <div class="flex pb-4 pr-4">
        <div class="ml-auto space-x-3">
          <button type="button" class="px-3 py-2 rounded-2xl text-red-500 text-sm" @click="hide">
            Discard
          </button>
          <button type="button"
            class="px-5 py-1.5 rounded-md text-white text-sm bg-blue-500 hover:bg-blue-800 disabled:bg-gray-300"
            :disabled="form.busy" @click="save">
            <span class="flex items-center gap-2">
              <spinner v-if="form.busy" />
              Save
            </span>
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

// stores
import { otherAppNavigationStore } from '@/stores/other_app_navigation'

// types
import type { OtherApp } from '@/stores/other_app_navigation'

const modal = ref<InstanceType<typeof Modal>>()
const selectedApp = ref<OtherApp | null>(null)
const emits = defineEmits(['edited'])
const form = ref(
  new Form({
    'name': null,
    'description': null,
    'url': null,
    'icon': null,
  })
)

// functions
function show() {
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

function setOtherApp(app: OtherApp) {
  selectedApp.value = app
  form.value.name = app.name
  form.value.description = app.description
  form.value.url = app.url
  form.value.icon = app.icon
}

function save() {
  if (selectedApp.value) {
    otherAppNavigationStore().patch(selectedApp.value.id, form.value)
      .then(() => {
        hide()
        form.value.reset()
        emits('edited')
        toast.success('Successfully updated the app', {
          position: 'top-right',
        })
      })
      .catch(() => {
        toast.error('Failed to update the app', {
          position: 'top-right',
        })
      })
  }
}

defineExpose({
  show,
  setOtherApp
})
</script>
