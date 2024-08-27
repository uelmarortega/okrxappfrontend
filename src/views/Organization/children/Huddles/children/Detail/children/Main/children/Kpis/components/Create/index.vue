<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px]">
      <div class="flex items-center border-b px-4 py-4">
        <p class="text-gray-900">Add Key Performance Indicator</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>

      <form class="mb-3 min-h-[450px] px-4 border-b" @keydown="form.onKeydown($event)" @submit.prevent="submit">
        <div class="my-4">
          <div class="py-2">
            <label for="name" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              KPI Name or Title
            </label>
            <FormInput :form="form" field="name" placeholder="e.g. Increase Revenue from $10M to $20M" />
          </div>

          <div class="flex">
            <div class="py-2 w-[50%]">
              <label for="period_covered" class="text-[.875rem] leading-normal text-gray-600 font-normal">
                Date Range
              </label>

              <div class="flex items-center">
                <FormInput :form="form" field="start_date" type="date"
                  class="w-[50%] bg-white bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] mr-4" />
                <span>to</span>
                <FormInput :form="form" field="end_date" type="date"
                  class="w-[50%] bg-white bg-white border-gray-300 text-gray-900 text-base rounded-[0.35rem] ml-4" />
              </div>
            </div>
          </div>

          <div class="py-2">
            <label for="valueType" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Value Type
            </label>
            <Select @update:model-value="handleValueType" :options="valueTypes" size="sm" class="w-[80px]" />
          </div>

          <div class="py-2">
            <label for="way_points" class="text-[.875rem] leading-normal text-gray-600 font-normal">
              Way Points
            </label>
            <div class="flex mb-2">
              <div class="text-sm text-muted">
                Data metrics that can be measured and reported in a table or graphical format.
              </div>
              <div class="ml-auto">
                <button v-tippy="'Table View'" type="button" class="p-0 px-1" @click="currentView = 'table'"
                  :class="{ 'text-primary': currentView == 'table' }">
                  <Fa :icon="['fal', 'table']"></Fa>
                </button>
                <button v-tippy="'Graph View'" type="button" class="p-0 px-1" @click="currentView = 'graph'"
                  :class="{ 'text-primary': currentView == 'graph' }">
                  <Fa :icon="['fal', 'chart-line']"></Fa>
                </button>
              </div>
            </div>

            <div v-if="!form.start_date || !form.end_date" class="text-gray-600 p-3 text-center bg-light rounded">
              Waypoints need a start date and an end date.
            </div>
            <div v-else>
              <WaypointsTable v-if="currentView == 'table'" :form="form" />
              <GraphicalPresentation v-else :form="form" />
            </div>
          </div>
        </div>
      </form>

      <div class="flex items-center justify-between pb-3 px-4">
        <!-- <UserMiniView :user="huddleUsers" /> -->
        <div class="ml-auto">
          <button @click="submit" :disabled="form.busy" class="text-white bg-primary px-3 py-1.5 text-base rounded">
            <Spinner v-if="form.busy" class="inline-block mr-1" />
            Save
          </button>
        </div>
      </div>

    </div>
  </Modal>
</template>
<script setup lang="ts">
//npm dependencies
import { ref, computed } from 'vue'
import { Spinner } from 'flowbite-vue'
// lib
import Form from '@/lib/Form'

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { kpiStore } from '@/stores/kpi/kpi'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'


// relative components
import WaypointsTable from './components/WaypointsTable/index.vue'
import GraphicalPresentation from './components/GraphicalPresentation.vue'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  },
  kpiLength: {
    type: Number,
    default: 0
  }
})

const modal: any = ref(null)
const currentView = ref('table')
const form: any = ref(
  new Form({
    huddle_id: null,
    user_id: null,

    name: null,
    value_type: 'number',
    start_date: null,
    end_date: null,
    current_view: "graph",
    waypoints: [],
    kpiable_id: null,
    kpiable_type: "huddle",
    sort: null,
    eager_loads: ['kpiWaypoints']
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

const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id)
)


function handleValueType(type: any) {
  form.value.value_type = type
}

function show() {
  modal.value.show()

  form.value.huddle_id = props.huddle.huddle_id
  form.value.user_id = sessionStore().meta?.current_user_id
  form.value.kpiable_id = props.huddle.huddle_id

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
  kpiStore().post(form.value).then((data: any) => {
    console.log("kpi added", data)
    hide()
  }).catch((error: any) => {
    console.log("failed", error)
  })
}

defineExpose({
  show,
  hide
})
</script>