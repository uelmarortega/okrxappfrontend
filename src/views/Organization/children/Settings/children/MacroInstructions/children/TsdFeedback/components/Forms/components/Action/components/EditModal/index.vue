<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Edit Template</p>

        <Status class="ml-auto mr-6" :tsd-feedback="tsdFeedback" />
        <Fa :icon="['fal', 'times']" class="cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div class="flex">
        <div class="grow flex flex-col">
          <div class="grow p-4">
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
        <div class="bg-gray-100 w-[400px] bg-gray-100 dark:bg-black-800/50">
          <div class="min-h-[500px] relative">
            <Forms :tsdFeedback="tsdFeedback" />
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// common components
import { ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

// relative components
import Forms from './components/Forms/index.vue'
import Status from './components/Status.vue'
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// state
const modal = ref<InstanceType<typeof Modal>>()
const form = ref<Form>(
  new Form({
    name: null,
    description: null
  })
)

// methods
function show() {
  form.value.fill(props.tsdFeedback)
  modal.value?.show()
}
function hide() {
  modal.value?.hide()
}
function submit() {
  tsdFeedbackStore().patch(props.tsdFeedback.tsd_feedback_id, form.value)
  .then(() => {
    hide()
  })
}

defineExpose({
  show,
  hide
})
</script>
