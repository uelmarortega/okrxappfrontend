<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Create Template</p>

        <div class="ml-auto">
          <Fa :icon="['fal', 'times']" class="cursor-pointer" @click="hide" />
        </div>
      </div>
      <div>
        <div class="p-4">
          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">Name</div>
            <FormInput
              inputClass="+text-sm"
              :form="form"
              field="name"
              placeholder="Name of your template"
            />
          </div>
          <div class="mb-3">
            <div class="text-gray-500 mb-1 dark:text-black-400">Description</div>
            <FormTextarea
              inputClass="+text-sm"
              :form="form"
              field="description"
              placeholder="Description"
            />
          </div>
        </div>
      </div>
      <div class="border-t flex p-3 dark:border-t-gray-600">
        <div class="ml-auto">
          <Button @click="submit" :disabled="form.busy">
            <div class="flex">
              <Spinner color="purple" v-if="form.busy" class="mr-2" />
              Save
            </div>
          </Button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const emits = defineEmits(['created'])

// states
const modal = ref<InstanceType<typeof Modal>>()
const form = ref<Form>(
  new Form({
    name: null,
    description: null,
    is_template: true
  })
)

// methods
async function submit() {
  await tsdFeedbackStore().post(form.value)
  emits('created')
  hide()
}
function show() {
  form.value.reset()
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

defineExpose({
  show,
  hide
})
</script>
