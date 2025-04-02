<template>
  <Modal ref="modal">
    <div class="w-[1500px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b px-6 py-4 dark:border-b-gray-600">
        <p class="font-bold text-gray-900 dark:text-white">Edit Form</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div v-if="isLoaded">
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
        <div class="border-t flex p-3 dark:border-t-gray-600">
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
      <div v-else class="p-6 flex">
        <Spinner color="purple" class="mx-auto" size="7" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch, type PropType } from 'vue'
import { Button, Spinner, Toggle } from 'flowbite-vue'

// types
import { type Form as FormType } from '@/types/Form/Form'
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'

// stores
import { formStore } from '@/stores/form/form'
import { formFieldStore } from '@/stores/form/form_field'
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import FormTextarea from '@/components/atomic-design/molecules/FormTextarea.vue'

// relative components
import RatingScales from '../../../CreateModal/components/RatingScales/index.vue'
import FieldSet from '../../../CreateModal/components/FieldSet/index.vue'
import FormFieldSettings from '../../../CreateModal/components/FormFieldSettings/index.vue'

const props = defineProps({
  form: {
    type: Object as PropType<FormType>,
    required: true
  },
  tsdFeedbackForm: {
    type: Object as PropType<TsdFeedbackForm>,
    required: true
  }
})

// state
const isLoaded = ref(false)
const modal = ref<InstanceType<typeof Modal>>()
const vform = ref<Form>(
  new Form({
    title: null,
    description: null,
    is_auto_assign_member: null,
    is_auto_assign_facilitator: null,
    is_auto_assign_client: null,
    fields: []
  })
)

// methods
function submit() {
  vform.value.eager_loads = ['form']
  tsdFeedbackFormStore()
    .patch(props.tsdFeedbackForm.tsd_feedback_form_id || 0, vform.value)
    .then(() => {
      hide()
    })
}
function show() {
  isLoaded.value = false
  vform.value.fill(props.tsdFeedbackForm)
  vform.value.title = props.form.title
  vform.value.description = props.form.description
  modal.value?.show()
  formFieldStore().setCurrentFormFieldId(null)
  fetch()
}
function hide() {
  modal.value?.hide()
}
async function fetch() {
  await formStore()
    .find(props.form.form_id, {
      eager_loads: ['formFields']
    })
    .then((data: any) => {
      vform.value.fields = data.form_fields
    })

  isLoaded.value = true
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
