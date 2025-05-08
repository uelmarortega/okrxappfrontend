<template>
  <Modal ref="modal">
    <div class="w-[500px] bg-white rounded dark:bg-black-700">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t dark:border-b-gray-600 dark:bg-black-700">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Input Needed</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>

      <div class="p-4">
        <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
          Employment Date
        </div>
        <DatePicker id="employment_date" :form="form" field="employment_date" />
      </div>

      <div class="border-t dark:border-t-gray-600">
        <div class="flex justify-end p-4">
          <button type="button" class="text-gray-500 text-center flex justify-center rounded-md shadow-sm px-3 py-2" @click="cancel">
            Cancel
          </button>
          <button :disabled="!form.employment_date" type="button" class="text-white text-center flex justify-center rounded-md bg-blue-500 shadow-sm px-3 py-2" @click="submitResolve">
            Submit
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
import { ref, type PropType } from 'vue';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  form: {
    type: Object as PropType<Form>,
    required: true
  },
})

// refs
const modal = ref<InstanceType<typeof Modal>>()
const submitResolve = ref()
const submitReject = ref()

// functions
function show() {
  modal.value?.show()

  return new Promise<void>((resolve, reject) => {
    if (props.form.employment_date) {
      resolve()
      hide()
    } else {
      submitResolve.value = () => { resolve(); hide() }
      submitReject.value = () => { reject(); hide() }
    }
  })
}
function hide() {
  modal.value?.hide()
}
function cancel() {
  hide()
  submitReject.value?.()
}

defineExpose({
  show,
  hide
})
</script>