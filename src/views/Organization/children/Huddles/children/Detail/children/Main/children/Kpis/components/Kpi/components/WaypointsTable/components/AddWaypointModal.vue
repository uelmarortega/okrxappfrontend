<template>
  <Modal ref="addWaypointModal">
    <div class="w-[30rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center rounded-t dark:bg-black-700 border-b dark:border-b-gray-600">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal capitalize dark:text-white">
            Add Row
          </h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none mr-3 dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="bg-white rounded-b px-4 pt-1 pb-4 space-y-2 dark:bg-black-700">
        <div class="py-2 w-full">
          <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Date
          </label>

          <div class="flex items-center">
            <DatePicker id="date" :form="waypointForm" field="date"  :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" isFormInput/>
          </div>
        </div>

        <div class="py-2 w-full">
          <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Value Acquired
          </label>

          <div class="flex items-center">
            <FormInput :form="entryForm" field="value" type="number"
              class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" />
          </div>
        </div>

        <div class="py-2 w-full">
          <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
            Target Value
          </label>

          <div class="flex items-center">
            <FormInput :form="waypointForm" field="value" type="number"
              class="w-full bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem]" />
          </div>
        </div>

        <div class="flex items-center justify-between pb-3">
          <div class="ml-auto">
            <button type="button" @click="submit" :disabled="waypointForm.busy" class="text-white bg-primary px-3 py-1.5 text-base rounded">
              <Spinner color="purple" v-if="waypointForm.busy" class="inline-block mr-1" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// lib
import Form from '@/lib/Form'

// store
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import { Spinner } from 'flowbite-vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  },
  waypointCount: {
    type: Number,
    required: true
  }
})

const addWaypointModal = ref()

const waypointForm = ref(
  new Form({
    okrx_id: null,
    name: null,
    value: 0,
    date: null,
    date_to: null
  })
)

const entryForm = ref(
  new Form({
    okrx_id: null,
    value: 0,
    date: null,
  })
)

function show() {
  addWaypointModal.value.show()
}

function hide() {
  if (addWaypointModal.value) {
    addWaypointModal.value.hide()
  }
}

function submit() {
  waypointForm.value.okrx_id = props.kpi.okrx_id
  waypointForm.value.name = `Waypoint ${props.waypointCount + 1}`
  waypointForm.value.date_to = waypointForm.value.date
  entryForm.value.okrx_id = props.kpi.okrx_id
  entryForm.value.date = waypointForm.value.date

  okrxWaypointStore().post(waypointForm.value)
  okrxEntryStore().post(entryForm.value)
  
  hide()
}

defineExpose({
  show,
  hide
})
</script>