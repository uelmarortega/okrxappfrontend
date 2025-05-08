<template>
  <button @click="show" v-tippy="'Convert to Scoreboard'">
    <ScoreboardIcon />
  </button>
  <Modal ref="modal">
    <div v-if="isLoading" class="p-4 w-[500px] bg-white rounded dark:bg-black-700">
      <Spinner color="purple" class="mx-auto" size="10" />
    </div>
    <div v-else-if="!isAccessible" class="w-[500px] h-[300px] relative bg-white rounded dark:bg-black-700">
      <UnableToAccessPage title="Access denied" description="You need permission to convert this to scoreboard." />
    </div>
    <div v-else class="w-[1100px] bg-white rounded dark:bg-black-700">
      <div class="flex items-center border-b dark:border-b-gray-600 px-6 py-4">
        <p class="font-bold text-gray-900 dark:text-white">Convert XFactor to Scoreboard</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>
      <div v-if="parentOkrx" class="border-b p-3 dark:border-b-gray-600">
        <div class="grid grid-cols-5 gap-4">
          <div class="col-span-1 py-3 font-semibold dark:text-black-400">Objective/KR1</div>
          <div class="col-span-4">
            <div class="border rounded mb-2 dark:border-gray-600">
              <div class="flex items-center" :class="{ 'border-b dark:border-b-gray-600': parentOkrx.key_result_statement }">
                <div class="pl-3">
                  <ObjectiveIcon />
                </div>
                <div class="py-2 px-3 dark:text-white">
                  {{ parentOkrx.objective_statement }}
                </div>
              </div>
              <div class="flex items-center dark:text-white" v-if="parentOkrx.key_result_statement">
                <div class="pl-3">
                  <KeyResultIcon />
                </div>
                <div class="py-2 px-3">
                  {{ parentOkrx.key_result_statement }}
                </div>
              </div>
            </div>
            <div class="text-sm text-gray-500 dark:text-black-400">
              Stay focused on what it is your need to achieve.
            </div>
          </div>
        </div>
      </div>
      <form @submit.prevent="saveAsDraft" @keydown="form.onKeydown($event)">
        <div class="gap-y-4">
          <div class="p-3">
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3">
                <!--  -->
              </div>
              <div class="col-span-4 flex">
                <XFactorIcon class="inline-block mr-2" />
                <div class="dark:text-black-400">
                  XFactor Details
                  <div class="text-gray-500 dark:text-black-400">
                    Identify the XFactor that will help you achieve your objective.
                  </div>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 font-semibold dark:text-black-400">XFactor Statement</div>
              <div class="col-span-4">
                <FormInput inputClass="text-sm" :form="form" field="xfactor_statement"
                  placeholder="e.g Lead Outbound Calls" />
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">Verb</div>
              <div class="col-span-4">
                <FormInput inputClass="text-sm" :form="form" field="action" placeholder="e.g Deliver" />
              </div>
            </div>
            <Quantity :form="form" />
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">To Measure</div>
              <div class="col-span-4">
                <FormInput inputClass="text-sm" :form="form" field="measure" placeholder="e.g outbound calls" />
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">Quality</div>
              <div class="col-span-4">
                <FormInput inputClass="text-sm" :form="form" field="quality"
                  placeholder="e.g using the latest matrix" />
              </div>
            </div>
            <Consistency :form="form" />
            <ByWhen :form="form" />
          </div>
          <div class="p-3">
            <StatementPreview :form="form" />
          </div>
          <div class="border-t dark:border-t-gray-600 p-4 flex">
            <div>
              <Okrxable :okrx="okrx" />
            </div>
            <div class="ml-auto space-x-3">
              <Button :disabled="form.busy" class="dark:border-gray-600 dark:text-white" type="submit" outline>
                <spinner class="inline-block mr-2" v-if="form.busy && form.status == 'draft'" />
                Save and Exit
              </Button>
              <Button :disabled="form.busy" type="button" @click="convert">
                <spinner class="inline-block mr-2" v-if="form.busy && form.status == 'active'" />
                Convert to Scoreboard
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import { format } from 'date-fns'

// lib
import Form from '@/lib/Form'
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'
import type { Okrx } from '@/types/Okrx/Okrx'

// store
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import ScoreboardIcon from '@/components/atomic-design/atoms/icons/okrx/Scoreboard.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import Quantity from './components/Quantity.vue'
import ByWhen from './components/ByWhen.vue'
import StatementPreview from './components/StatementPreview.vue'
import Consistency from './components/Consistency.vue'
import Okrxable from '../../../../../ObjectiveStatement/components/Converter/components/Okrxable.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const modal: any = ref(null)
const form: any = ref(
  new Form({
    xfactor_statement: null,
    type: 'xfactor',
    scoreboard_type: 'lead',

    action: null,
    quality: null,
    measure: null,
    frequency: 'daily',
    measurement_type: 'number',
    start_value: 0,
    target_value: null,
    start_date: null,
    end_date: null,
    is_target_date_range: 0,

    enable_lower_upper_limits: null,
    stretch_target_from: null,
    stretch_target_to: null,

    status: 'active'
  })
)
const isLoading = ref(false)
const isAccessible = ref(false)

// computed
const parentOkrx: any = computed(() =>
  okrxStore().entries.find((okrx: any) => okrx.okrx_id == props.okrx.parent_id)
)

function submit() {
  // include eager loads
  form.value.eager_loads = ['okrxWaypoints']
  okrxStore()
    .patch(props.okrx.okrx_id, form.value)
    .then(() => {
      hide()
    })
}

function saveAsDraft() {
  form.value.status = 'draft'
  submit()
}

function convert() {
  form.value.status = 'active'
  submit()
}

const show = () => {
  form.value.fill(props.okrx)
  form.value.operator = props.okrx.operator || '='
  form.value.scoreboard_type = props.okrx.scoreboard_type || 'lead'
  form.value.frequency = props.okrx.frequency || 'daily'
  form.value.measurement_type = props.okrx.measurement_type || OkrxMeasurementType.Number
  form.value.start_date = props.okrx.start_date || format(new Date(), 'yyyy-MM-dd')
  form.value.start_value = 0
  if (modal.value) {
    modal.value.show()
  }

  isLoading.value = true
  okrxStore().validateAccess(props.okrx.okrx_id, { check_ability_to_convert: true })
    .then((data) => {
      if (data) {
        isAccessible.value = true
      }
      isLoading.value = false
    })
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})

watch(
  () => form.value.frequency,
  () => {
    if (form.value.frequency != null) {
      form.value.scoreboard_type = 'lead'
    } else {
      form.value.scoreboard_type = 'lag'
    }
  }
)
</script>
