<template>
  <Modal ref="modal">
    <div class="w-[800px] bg-white dark:bg-black-700 rounded">
      <div v-if="!isLoading">
        <div class="flex items-center px-4 py-4 border-b dark:border-b-gray-600">
          <p class="font-bold dark:text-white">
            Edit Role and Permissions
          </p>
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
        </div>
        <div class="p-4 overflow-auto max-h-[800px]">
          <div class="mb-3">
            <div class="text-sm text-gray-500 mb-1 dark:text-black-400">
              Name
            </div>
            <FormInput :disabled="!isNameAndDescriptionEditable" :form="form" field="name" />
          </div>
          <div class="mb-3">
            <div class="text-sm text-gray-500 mb-1 dark:text-black-400">
              Description
            </div>
            <FormTextarea :disabled="!isNameAndDescriptionEditable" :form="form" field="description" />
          </div>

          <div>
            <Permissions :form="form" />
          </div>
        </div>
        <div class="flex p-3 border-t dark:border-t-gray-600">
          <div class="ml-auto">
            <button @click="hide" class="p-2 text-gray-500 mr-3">
              Close
            </button>
            <Button class="py-[0.5rem]" :disabled="form.busy" @click="submit">
              <div class="flex">
                <Spinner color="purple" v-if="form.busy" class="mr-3" />
                Save
              </div>
            </Button>
          </div>
        </div>
      </div>
      <div v-else class="p-4">
        <LoaderPlaceholder />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { Role } from '@/types/User/Role/Role'

// composables
import useRole from '@/composables/utils/Role/useRole'

// stores
import { roleStore } from '@/stores/role/role'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import Permissions from './components/Permissions/index.vue'

const props = defineProps({
  role: {
    type: Object as PropType<Role>,
    required: true
  }
})

// state
const isLoading = ref(false)
const modal = ref<typeof Modal>()
const form = ref<Form>(new Form({
  name: null,
  description: null,
  permissions: [],
}))

// computed
const isNameAndDescriptionEditable = computed(() => !useRole().checkIfDefaultMemberRole(props.role))

// methods
function fetch() {
  isLoading.value = true
  roleStore().find(props.role.role_id, {
    eager_loads: ['permissions']
  }, null, true)
    .then((role: any) => {
      isLoading.value = false
      form.value.name = role.name
      form.value.description = role.description
      form.value.permissions = role.permissions.map((permission: any) => permission.name)
    })
}
function show() {
  fetch()
  if (modal.value) {
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  roleStore().patch(props.role.role_id, form.value)
    .then(() => {
      hide()
    })
}

defineExpose({
  show,
  hide
})
</script>
