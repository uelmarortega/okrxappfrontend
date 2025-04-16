<template>
  <div class="mx-auto max-w-[800px] py-6">
    <div class="font-semibold mb-4 dark:text-black-400" v-if="okrx.type === OkrxType.Okr">
      Describe your Objective and Key Result
    </div>
    <div class="font-semibold mb-4 dark:text-black-400" v-else-if="okrx.type === OkrxType.Xfactor">
      Describe your Xfactor
    </div>

    <div class="mb-3" v-if="okrx.type === OkrxType.Okr">
      <div class="text text-gray-700 dark:text-black-400 mb-2">Objective</div>
      <FormInput size="sm" :form="form" field="objective_statement" />
    </div>
    <div class="mb-3" v-else-if="okrx.type === OkrxType.Xfactor">
      <div class="text text-gray-700 dark:text-black-400 mb-2">Short Name</div>
      <FormInput size="sm" :form="form" field="xfactor_statement" />
    </div>
    <div class="mb-3">
      <div v-if="okrx.type === OkrxType.Okr" class="text text-gray-700 dark:text-black-400 mb-2">
        Key Result defines how your objective will be measured.
        <Fa class="text-primary dark:text-white" :icon="['fal', 'info-circle']" />
      </div>

      <LineInput :form="form" field="action" placeholder="Verb (e.g. increase)" />
      <LineInput :form="form" field="measure" placeholder="What to measure? (e.g. sales revenue)" />
    </div>

    <table class="w-full">
      <tr>
        <td>
          <div class="py-2 whitespace-nowrap pr-4 dark:text-black-400">Measurement Type</div>
        </td>
        <td class="flex">
          <div v-for="measurement_type in measurementTypes" :key="measurement_type.value" class="mr-4">
            <Radio v-model="form.measurement_type" :label="measurement_type.text" :value="measurement_type.value" />
          </div>
        </td>
      </tr>
      <tr>
        <td class="align-top" width="100px">
          <div class="py-2">
            <div class="dark:text-black-400">From</div>
            <div class="text-xs text-muted pr-3 dark:text-black-400">(Please specify current and target value)</div>
          </div>
        </td>
        <td>
          <div class="flex justify-content-between">
            <line-input :form="form" field="start_value" type="number" placeholder="X Value" />
            <div class="p-3">to</div>
            <line-input :form="form" field="target_value" type="number" placeholder="Y Value" />
          </div>
          <div class="mt-3">
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="form.enable_stretch_target" type="checkbox" value="" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-gray-400 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
              </div>
              <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">Enable stretch target</span>
            </label>
            <!-- <b-form-checkbox v-model="form.enable_stretch_target" name="check-button" switch>
                Enable stretch target
              </b-form-checkbox> -->
            <div class="flex mt-1" v-if="form.enable_stretch_target">
              <div>
                <FormInput size="sm" :form="form" field="stretch_target_from" type="number" style="width: 200px"
                  placeholder="X" />
              </div>
              <div class="px-3 py-2">to</div>
              <div>
                <FormInput size="sm" :form="form" field="stretch_target_to" type="number" style="width: 200px"
                  placeholder="Y" />
              </div>
            </div>
          </div>
        </td>
      </tr>
      <tr v-if="okrx.type === OkrxType.Xfactor">
        <td class="align-top" width="200px">
          <div class="py-2">
            <div class="dark:text-black-400">Consistency</div>
            <div class="text-xs text-muted pr-3 dark:text-black-400">(When to reset goal)</div>
          </div>
        </td>
        <td>
          <Consistency :form="form" />
        </td>
      </tr>
      <tr>
        <td class="align-top pt-3">
          <span class="text-nowrap mr-4 dark:text-black-400"> Start Date </span>
        </td>
        <td class="align-top">
          <div class="py-2">
            <DatePicker id="start_date" :form="form" field="start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="mb-0 text-right" isFormInput/>
          </div>
        </td>
      </tr>
      <tr>
        <td class="align-top pt-3">
          <span class="text-nowrap mr-4 dark:text-black-400"> End Date </span>
        </td>
        <td class="align-top">
          <div class="py-2">            
            <DatePicker id="end_date" :form="form" field="end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" class="mb-0 text-right" isFormInput/>
          </div>
        </td>
      </tr>
    </table>

    <Alert v-if="isSubjectForWaypointReset" icon type="warning" class="rounded-md">
      Changes to the scoreboard (Y values, Start/End Dates) will reset your waypoints. You can opt to not reset the waypoints by checking the checkbox.

      <div class="flex items-center mt-3">
        <Checkbox class="!justify-start" v-model="form.maintain_waypoints" :value="true" label="" />
        <span class="ml-2 font-medium text-black-900">Maintain Waypoints</span>
      </div>
    </Alert>

    <div class="mt-3 text-right">
      <Button :disabled="form.busy || okrx.status === Status.Retired" @click="submit" size="md" variant="primary">
        <Spinner color="purple" v-if="form.busy" class="inline-block mr-2" />
        Save
      </Button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, onMounted, computed, watch } from 'vue'
import { Radio, Spinner, Alert } from 'flowbite-vue'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import LineInput from '@/components/atomic-design/molecules/Inputs/LineInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import { Checkbox } from 'flowbite-vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// stores
import { okrxStore } from '@/stores/okrx/okrx'
import OkrxType from '@/enum/modules/okrx/OkrxType'

// relative components
import Consistency from './Lead/components/Consistency.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    objective_statement: null,
    xfactor_statement: null,
    action: null,
    measure: null,
    measurement_type: null,
    start_value: null,
    target_value: null,
    enable_stretch_target: null,
    stretch_target_from: null,
    stretch_target_to: null,
    start_date: null,
    end_date: null,
    frequency: null,
    scoreboard_type: null,
    maintain_waypoints: false,
    eager_loads: ['okrxWaypoints']
  })
)

// computed
const measurementTypes = computed(() => [
  { text: 'Num (#)', value: 'number' },
  { text: 'Percentage (%)', value: 'percent' },
  { text: 'Amount ($)', value: 'amount' }
])

const isSubjectForWaypointReset = computed(() => {
  return (
    form.value.start_date != form.value.originalData.start_date ||
    form.value.end_date != form.value.originalData.end_date ||
    form.value.target_value != form.value.originalData.target_value
  )
})

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
    .then(() => {
      toast.success('Scoreboard updated successfully.', {
        position: 'top-right',
      })
    })
}

onMounted(() => {
  form.value.update(props.okrx)
  if (props.okrx.scoreboard_type === ScoreboardType.Lag) {
    form.value.frequency = null
  }
})

watch(() => form.value.frequency, () => {
  if (form.value.frequency != null) {
    form.value.scoreboard_type = ScoreboardType.Lead
  }
})
</script>