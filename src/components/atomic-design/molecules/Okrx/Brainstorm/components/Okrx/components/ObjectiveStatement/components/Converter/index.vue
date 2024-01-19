<template>
  <button @click="show" v-tippy="'Covert to Scoreboard'">
    <ScoreboardIcon />
  </button>
  <Modal ref="modal">
    <form
      @submit.prevent="saveAsDraft"
      @keydown="form.onKeydown($event)"
      class="w-[1100px] bg-white rounded"
    >
      <div class="flex items-center border-b relative">
        <div class="absolute px-3">
          <ObjectiveIcon v-tippy="'Objective'" />
        </div>
        <input
          v-model="form.objective_statement"
          type="text"
          :class="form.errors.any() ? '!border-danger focus:ring-red-500' : ''"
          @keydown="form.errors.clear('objective_statement')"
          class="bg-gray-50 border-0 text-gray-900 rounded-t block w-full py-3 px-10"
          placeholder="Type your Objective here"
          required
        />
        <button type="button" class="absolute right-[0px] ml-auto px-3" @click="hide">
          <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
        </button>
      </div>
      <div class="gap-y-4">
        <div class="flex">
          <div class="p-3 py-6">
            <KeyResultIcon v-tippy="'Key Result'" />
          </div>
          <div class="grow p-3">
            <div class="mb-6">
              <div>Enter Key Result Fields</div>
              <div class="text-gray-500 text-sm">
                A metric for the progress of your objective. It should be specific, measurable, and
                time-bound.
              </div>
            </div>
            <div class="grid grid-cols-5 gap-4 mt-3">
              <div class="col-span-1 py-3">Key Result Statement</div>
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
              <div class="col-span-1 py-3">Action</div>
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
              <div class="col-span-1 py-3">To Measure</div>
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
        <div class="border-t p-4 flex">
          <div>
            {{ okrx.okrxable_type }}
          </div>
          <div class="ml-auto space-x-3">
            <Button :disabled="form.busy" type="submit" outline>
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

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import ScoreboardIcon from '@/components/atomic-design/atoms/icons/okrx/Scoreboard.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

// relative components
import Quantity from './components/Quantity.vue'
import ByWhen from './components/ByWhen.vue'
import StatementPreview from './components/StatementPreview.vue'
// import { userStore } from '@/stores/user'
// import { huddleStore } from '@/stores/huddle/huddle'
import { okrxStore } from '@/stores/okrx/okrx'
import OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'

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

// computed
// const user = computed(() => {
//   if (props.okrx.okrxable_type == 'user') {
//     return userStore().entries.find((user: any) => user.user_id == props.okrx.okrxable_id)
//   }
// })
// const huddle = computed(() => {
//   if (props.okrx.okrxable_type == 'huddle') {
//     return huddleStore().entries.find((huddle: any) => huddle.huddle_id == props.okrx.okrxable_id)
//   }
// })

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
