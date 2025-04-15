<template>
  <Modal ref="modal" title="">
    <div class="bg-white dark:bg-black-700 rounded w-[500px]">
      <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
        <p class="font-semibold text-gray-900 dark:text-white">Edit Department</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-gray-600" @click="hide" />
      </div>

      <div class="p-4 space-y-2">
        <div>
          <label for="name" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            Name
          </label>
          <FormInput id="name" :form="form" placeholder="Enter department name" field="name" />
        </div>
        <div>
          <label for="description" class="text-[.875rem] dark:text-black-400 leading-normal text-gray-600 font-normal">
            Description
          </label>
          <FormTextarea inputClass="+text-sm" :form="form" field="description"
            placeholder="Enter department description" />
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

// store
import { departmentStore } from '@/stores/department/department'

// types
import type { Department } from '@/types/Department/Department'

const modal = ref<InstanceType<typeof Modal>>()
const selectedDepartment = ref<Department | null>(null)
const emits = defineEmits(['edited'])
const form = ref(
  new Form({
    'name': null,
    'description': null,
  })
)

// functions
function show() {
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

function setDepartment(department: Department) {
  selectedDepartment.value = department
  form.value.name = department.name
  form.value.description = department.description
}

function save() {
  if (selectedDepartment.value) {
    departmentStore().patch(selectedDepartment.value?.department_id, form.value)
      .then(() => {
        hide()
        form.value.reset()
        emits('edited')
        toast.success('Successfully edited a department', {
          position: 'top-right',
        })
      })
      .catch(() => {
        toast.error('Failed to edit a department', {
        position: 'top-right',
      })
      })
  }
}

defineExpose({
  show,
  setDepartment
})
</script>