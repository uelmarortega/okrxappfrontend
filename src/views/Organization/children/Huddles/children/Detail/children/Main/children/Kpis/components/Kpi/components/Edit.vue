<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px] dark:bg-black-700">
      <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
        <p class="text-gray-900 dark:text-white">Edit Key Performance Indicator</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>

      <div class="mb-3 min-h-[450px] px-4 border-b dark:border-b-gray-600">
        <div class="my-4">
          <div class="py-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              KPI Name or Title
            </label>
            <FormInput :form="form" field="objective_statement" placeholder="e.g. Increase Revenue from $10M to $20M" />
          </div>

          <div class="flex">
            <div class="py-2 w-[50%]">
              <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
                Date Range
              </label>

              <div class="flex items-center dark:text-black-400">
                <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="w-[50%] bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] mr-4" isFormInput/>
                <span>to</span>
                <DatePicker id="end_date" :form="form" field="end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="w-[50%] bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] ml-4" isFormInput/>
              </div>
            </div>
          </div>

          <div class="py-2">
            <label for="valueType" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Value Type
            </label>
            <Select @update:model-value="handleValueType" :options="valueTypes" v-model="kpi.measurement_type" size="sm" class="w-[80px]" />
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between pb-3 px-4">
        <!-- <UserMiniView :user="huddleUsers" /> -->
        <div class="ml-auto">
          <button type="button" @click="submit" :disabled="form.busy" class="text-white bg-primary px-3 py-1.5 text-base rounded">
            <Spinner color="purple" v-if="form.busy" class="inline-block mr-1" />
            Save
          </button>
        </div>
      </div>

    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// lib
import Form from '@/lib/Form'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// type
import type { Okrx } from '@/types/Okrx/Okrx'

const props = defineProps({
  kpi: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const modal: any = ref(null)
const form = ref<Form>(new Form({
  objective_statement: null,
  start_date: null,
  end_date: null,
  measurement_type: null
}))

const valueTypes = computed(() => {
  const options = [
    { label: '#', value: 'number' },
    { label: '%', value: 'percent' },
    { label: '$', value: 'amount' }
  ]

  return options
})

function handleValueType(type: any) {
  form.value.measurement_type = type
}

function show() {
  modal.value.show()
  form.value.fill(props.kpi)
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  okrxStore().patch(props.kpi.okrx_id, form.value)
    .then(() => {
      hide()
    })
    .catch(() => {
      toast.error('Failed to update KPI')
    })
}

defineExpose({
  show,
  hide
})
</script>