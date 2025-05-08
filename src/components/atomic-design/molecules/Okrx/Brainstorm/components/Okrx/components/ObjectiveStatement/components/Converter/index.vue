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
    <form
      v-else
      @submit.prevent="saveAsDraft"
      @keydown="form.onKeydown($event)"
      class="w-[1100px] bg-white rounded dark:bg-black-700"
    >
      <div class="flex items-center border-b relative dark:border-b-gray-600">
        <div class="absolute px-3">
          <ObjectiveIcon v-tippy="'Objective'" />
        </div>
        <input
          v-model="form.objective_statement"
          type="text"
          :class="form.errors.any() ? '!border-danger focus:ring-red-500' : ''"
          @keydown="form.errors.clear('objective_statement')"
          class="bg-gray-50 border-0 text-gray-900 rounded-t block w-full py-3 px-10 dark:bg-black-700 dark:text-white"
          placeholder="Type your Objective here"
          required
        />
        <button type="button" class="absolute right-[0px] ml-auto px-3" @click="hide">
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
        </button>
      </div>
      <div class="gap-y-4">
        <div class="flex">
          <div class="p-3 py-6">
            <KeyResultIcon v-tippy="'Key Result'" />
          </div>
          <div class="grow p-3">
            <div class="mb-6">
              <div class="dark:text-white">Enter Key Result Fields</div>
              <div class="text-gray-500 text-sm dark:text-black-400">
                A metric for the progress of your objective. It should be specific, measurable, and
                time-bound.
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">Key Result Statement</div>
              <div class="col-span-4">
                <FormInput
                  inputClass="text-sm"
                  :form="form"
                  field="key_result_statement"
                  placeholder="Enter Key Result Statement"
                />
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">Action</div>
              <div class="col-span-4">
                <FormInput
                  inputClass="text-sm"
                  :form="form"
                  field="action"
                  placeholder="e.g Increase"
                />
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3 dark:text-black-400">To Measure</div>
              <div class="col-span-4">
                <FormInput
                  inputClass="text-sm"
                  :form="form"
                  field="measure"
                  placeholder="e.g Sales"
                />
              </div>
            </div>
            <Quantity :form="form" />
            <ByWhen :form="form" />
          </div>
        </div>
        <div class="p-3">
          <StatementPreview :form="form" />
        </div>
        <div class="border-t p-4 flex dark:border-t-gray-600">
          <div>
            <Okrxable :okrx="okrx" />
          </div>
          <div class="ml-auto space-x-3">
            <Button :disabled="form.busy" type="submit" class="dark:text-white dark:border-gray-600" outline>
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
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import ScoreboardIcon from '@/components/atomic-design/atoms/icons/okrx/Scoreboard.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

// relative components
import Quantity from './components/Quantity.vue'
import ByWhen from './components/ByWhen.vue'
import StatementPreview from './components/StatementPreview.vue'
import Okrxable from './components/Okrxable.vue'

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
    objective_statement: null,
    key_result_statement: null,
    type: 'okr',
    scoreboard_type: 'lag',

    action: null,
    measure: null,
    measurement_type: 'number',
    start_value: 0,
    target_value: null,
    start_date: null,
    end_date: null,
    is_target_value_range: 0,
    is_target_date_range: 0,

    enable_stretch_target: null,
    stretch_target_from: null,
    stretch_target_to: null,

    status: 'active'
  })
)
const isLoading = ref(false)
const isAccessible = ref(false)

// functions
function submit() {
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
  if(!form.value.is_target_value_range) {
    form.value.start_value = 0
  }
  submit()
}

const show = () => {
  form.value.fill(props.okrx)
  form.value.scoreboard_type = props.okrx.scoreboard_type || 'lag'
  form.value.measurement_type = props.okrx.measurement_type || OkrxMeasurementType.Number
  form.value.start_value = props.okrx.start_value || 0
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
</script>
