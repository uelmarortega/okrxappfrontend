<template>
  <Modal ref="modal">
    <div class="w-[1500px] bg-white dark:bg-black-700 rounded">
      <div class="flex items-center border-b dark:border-b-gray-600 px-6 py-4">
        <p class="font-bold text-gray-900 dark:text-white">Create Form</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div>
        <div class="flex h-[700px]">
          <div class="grow relative">
            <PerfectScrollbar class="!absolute w-full h-full">
              <div class="p-4">
                <div>
                  <div class="mb-3">
                    <div class="text-gray-500 mb-1 dark:text-black-400">Name</div>
                    <FormInput
                      inputClass="+text-sm"
                      :form="vform"
                      field="title"
                      placeholder="Name of your form"
                    />
                  </div>
                  <div class="mb-3">
                    <div class="text-gray-500 mb-1 dark:text-black-400">Description</div>
                    <FormTextarea
                      inputClass="+text-sm"
                      :form="vform"
                      field="description"
                      placeholder="Description"
                    />
                  </div>
                </div>
                <div class="flex gap-3">
                  <div class="flex-1">
                    <div class="border rounded flex p-3 dark:border-gray-600 dark:text-black-400">
                      <div>
                        Auto assign to team member
                        <Fa :icon="['fal', 'info-circle']" />
                      </div>
                      <div class="ml-auto">
                        <Toggle v-model="vform.is_auto_assign_member" />
                      </div>
                    </div>
                  </div>
                  <div class="flex-1">
                    <div class="border rounded flex p-3 dark:border-gray-600 dark:text-black-400">
                      <div>
                        Auto assign to facilitator
                        <Fa :icon="['fal', 'info-circle']" />
                      </div>
                      <div class="ml-auto">
                        <Toggle v-model="vform.is_auto_assign_facilitator" />
                      </div>
                    </div>
                  </div>
                  <div class="flex-1">
                    <div class="border rounded flex p-3 dark:border-gray-600 dark:text-black-400">
                      <div>
                        Auto assign to client
                        <Fa :icon="['fal', 'info-circle']" />
                      </div>
                      <div class="ml-auto">
                        <Toggle v-model="vform.is_auto_assign_client" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <FieldSet :form="vform" />
            </PerfectScrollbar>
          </div>
          <div class="bg-gray-100 w-[500px] flex flex-col dark:bg-black-800/50">
            <FormFieldSettings :form="vform" v-if="formFieldStore().currentFormFieldId" />
            <RatingScales v-else />
          </div>
        </div>
        <div class="border-t dark:border-t-gray-600 flex p-3">
          <div class="ml-auto">
            <Button @click="submit" :disabled="vform.busy">
              <div class="flex">
                <Spinner color="purple" v-if="vform.busy" class="mr-2" />
                Save
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, type PropType } from 'vue'
import { Button, Spinner, Toggle } from 'flowbite-vue'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

// relative components
import RatingScales from './components/RatingScales/index.vue'
import FieldSet from './components/FieldSet/index.vue'
import FormFieldSettings from './components/FormFieldSettings/index.vue'

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  },
  order: {
    type: Number,
    required: true
  }
})

// state
const modal = ref<InstanceType<typeof Modal>>()
const vform = ref<Form>(
  new Form({
    tsd_feedback_id: null,
    title: null,
    description: null,
    is_auto_assign_member: false,
    is_auto_assign_facilitator: false,
    is_auto_assign_client: false,
    fields: [],
    eager_loads: ['form']
  })
)

// methods
async function submit() {
  vform.value.tsd_feedback_id = props.tsdFeedback.tsd_feedback_id
  await tsdFeedbackFormStore().post(vform.value)
  hide()
}
function show() {
  vform.value.reset()
  modal.value?.show()
  formFieldStore().setCurrentFormFieldId(null)
}
function hide() {
  modal.value?.hide()
}

defineExpose({
  show,
  hide
})

watch(() => vform.value.is_auto_assign_client, () => {
  if (vform.value.is_auto_assign_client) {
    vform.value.is_auto_assign_member = false
    vform.value.is_auto_assign_facilitator = false
  }
})
watch(() => vform.value.is_auto_assign_facilitator, () => {
  if (vform.value.is_auto_assign_facilitator) {
    vform.value.is_auto_assign_member = false
    vform.value.is_auto_assign_client = false
  }
})
watch(() => vform.value.is_auto_assign_member, () => {
  if (vform.value.is_auto_assign_member) {
    vform.value.is_auto_assign_client = false
    vform.value.is_auto_assign_facilitator = false
  }
})
</script>
