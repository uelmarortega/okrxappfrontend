<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px] dark:bg-black-700">
      <div class="flex items-center border-b dark:border-b-gray-600 px-4 py-4">
        <p class="text-gray-900 dark:text-white">Add Key Performance Indicator</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>

      <form class="mb-3 min-h-[450px] px-4 border-b dark:border-b-gray-600" @keydown="form.onKeydown($event)">
        <div class="my-4">
          <div class="py-2">
            <label for="objective_statement" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              KPI Name or Title
            </label>
            <FormInput :form="form" field="objective_statement" placeholder="e.g. Increase Revenue from $10M to $20M" />
          </div>

          <div class="py-2">
            <label for="kpiableType" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              For
            </label>
            <Select id="kpiableType" @update:model-value="handleKpiableType" :options="kpiableTypes"
              v-model="form.okrxable_type" size="sm" class="w-[120px]" />
          </div>

          <div class="flex">
            <div class="py-2 w-[50%]">
              <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
                Date Range
              </label>

              <div class="flex items-center">
                <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="mr-4 w-[50%]" isFormInput/>
                <span class="dark:text-black-400">to</span>
                <DatePicker id="end_date" :form="form" field="end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="ml-4 w-[50%]" isFormInput/>
              </div>
            </div>
          </div>

          <div class="py-2">
            <label for="valueType" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Value Type
            </label>
            <Select id="valueType" @update:model-value="handleValueType" :options="valueTypes" size="sm"
              class="w-[80px]" />
          </div>

          <div class="py-2">
            <label for="way_points" class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">
              Way Points
            </label>
            <div class="flex mb-2">
              <div class="text-sm text-muted dark:text-gray-500">
                Data metrics that can be measured and reported in a table or graphical format.
              </div>
              <div class="ml-auto">
                <button v-tippy="'Table View'" type="button" class="p-0 px-1 dark:text-black-400 dark:hover:text-white" @click="currentView = 'table'"
                  :class="{ 'text-primary dark:text-white': currentView == 'table' }">
                  <Fa :icon="['fal', 'table']"></Fa>
                </button>
                <button v-tippy="'Graph View'" type="button" class="p-0 px-1 dark:text-black-400 dark:hover:text-white" @click="currentView = 'chart'"
                  :class="{ 'text-primary dark:text-white': currentView == 'chart' }">
                  <Fa :icon="['fal', 'chart-line']"></Fa>
                </button>
              </div>
            </div>

            <div v-if="!form.start_date || !form.end_date" class="text-gray-600 p-3 text-center bg-light rounded dark:bg-black-600 dark:text-black-400">
              Waypoints need a start date and an end date.
            </div>
            <div v-else>
              <WaypointsTable v-if="currentView == 'table'" :form="form" />
              <GraphicalPresentation v-else :form="form" />
              <div v-if="waypointError">
                <p v-for="(error, index) in waypointError" :key="index" class="text-red-500 text-sm">{{ error }}</p>
              </div>
            </div>
          </div>
        </div>
      </form>

      <div class="flex items-center justify-between pb-3 px-4">
        <div class="ml-auto">
          <button type="button" @click="submit" :disabled="form.busy"
            class="text-white bg-primary px-3 py-1.5 text-base rounded">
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
import { ref, computed, type PropType, watch } from 'vue'
import { Spinner } from 'flowbite-vue'

// lib
import Form from '@/lib/Form'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// type
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// relative components
import WaypointsTable from './components/WaypointsTable/index.vue'
import GraphicalPresentation from './components/GraphicalPresentation.vue'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  view: {
    type: String,
    required: true
  },
  kpiLength: {
    type: Number,
    default: 0
  }
})

const modal: any = ref(null)
const currentView = ref('table')
const waypointError = ref()
const form: any = ref(
  new Form({
    objective_statement: null,
    measurement_type: 'number',
    start_date: null,
    end_date: null,
    current_view: "chart",
    waypoints: [],
    okrxable_id: null,
    okrxable_type: "huddle-kpi",
    sort: null,
    eager_loads: ['kpiDetail', 'okrxWaypoints', 'okrxEntries']
  })
)

const valueTypes = computed(() => {
  const options = [
    { label: '#', value: 'number' },
    { label: '%', value: 'percent' },
    { label: '$', value: 'amount' }
  ]

  return options
})

const kpiableTypes = computed(() => {
  return [
    { label: 'Team', value: 'huddle-kpi' },
    { label: 'Individual', value: 'user-kpi' },
  ]
})

function handleValueType(type: any) {
  form.value.measurement_type = type
}

function handleKpiableType(type: string) {
  form.value.okrxable_type = type

  if (form.value.okrxable_type === 'huddle-kpi') {
    form.value.okrxable_id = props.huddle.huddle_id
  } else {
    form.value.okrxable_id = sessionStore().meta?.current_user_id
  }
}

function show() {
  modal.value.show()

  if (form.value.okrxable_type === 'huddle-kpi') {
    form.value.okrxable_id = props.huddle.huddle_id
  } else {
    form.value.okrxable_id = sessionStore().meta?.current_user_id
  }

  if (props.kpiLength == 0) {
    form.value.sort = 0
  } else if (props.kpiLength == 1) {
    form.value.sort = 1
  } else {
    form.value.sort = props.kpiLength + 1
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function submit() {
  okrxStore().storeKpi(form.value).then(() => {
    form.value = new Form({
      objective_statement: null,
      measurement_type: 'number',
      start_date: null,
      end_date: null,
      current_view: "chart",
      waypoints: [],
      okrxable_id: null,
      okrxable_type: "huddle-kpi",
      sort: null,
      eager_loads: ['kpiDetail', 'okrxWaypoints', 'okrxEntries']
    })
    hide()
  }).then((result: any) => {
    okrxStore().insert(result)
  })
  .catch((error: any) => {
    if (error.response?.status === 422) {
      waypointError.value = Object.keys(error.response.data.errors)
        .filter((error: string) => error.includes('waypoints'))
        .map((name) => {
          return error.response.data.errors[name][0]
        })
    }
  })
}

watch(
  () => props.view,
  (view) => {
    if (view === 'team') {
      handleKpiableType('huddle-kpi')
    } else {
      handleKpiableType('user-kpi')
    }
  },
  { immediate: true }
)

defineExpose({
  show,
  hide
})
</script>