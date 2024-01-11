<template>
  <div class="mx-auto max-w-[800px] py-6">
    <div class="font-semibold mb-4">Describe your Xfactor</div>

    <div class="mb-3">
      <div class="text text-gray-700 mb-2">Short Name</div>
      <FormInput size="sm" :form="form" field="objective_statement" />
    </div>
    <div class="mb-3">
      <div class="text text-gray-700 mb-2">
        Xfactors are used to measure things you can directly influence.
        <Fa class="text-primary" :icon="['fal', 'info-circle']" />
      </div>

      <LineInput :form="form" field="action" placeholder="Verb (e.g. deliver)" />
      <div class="flex items-center">
        <div class="border-r">
          <LineInput :form="form" field="target_value" placeholder="Quantity (e.g. 5)" />
        </div>
        <div class="px-3 flex border-b grow py-1 border-b-gray-300">
          <div
            v-for="measurement_type in measurementTypes"
            :key="measurement_type.value"
            class="mr-4"
          >
            <Radio
              v-model="form.measurement_type"
              :label="measurement_type.text"
              :value="measurement_type.value"
            />
          </div>
        </div>
      </div>
      <LineInput :form="form" field="measure" placeholder="Action (e.g Outbound Calls)" />
      <LineInput
        :form="form"
        field="action"
        placeholder="Quality (e.g quality standard checklist)"
      />
    </div>

    <table class="w-full">
      <tr>
        <td class="align-top" width="200px">
          <div class="py-2">
            <div>Consistency</div>
            <div class="text-xs text-muted pr-3">(When to reset goal)</div>
          </div>
        </td>
        <td>
          <Consistency :form="form" />
        </td>
      </tr>
      <tr>
        <td class="align-top pt-3">
          <span class="text-nowrap mr-4"> Start Date </span>
        </td>
        <td class="align-top">
          <div class="py-2">
            <FormInput
              size="sm"
              type="date"
              class="mb-0 text-right"
              :form="form"
              field="start_date"
            />
          </div>
        </td>
      </tr>
      <tr>
        <td class="align-top pt-3">
          <span class="text-nowrap mr-4"> End Date </span>
        </td>
        <td class="align-top">
          <div class="py-2">
            <FormInput
              size="sm"
              type="date"
              class="mb-0 text-right"
              :form="form"
              field="end_date"
            />
          </div>
        </td>
      </tr>
    </table>

    <div class="mt-3 text-right">
      <Button :disabled="form.busy" @click="submit" size="md" variant="primary">
        <Spinner v-if="form.busy" class="inline-block mr-2" />
        Save
      </Button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, onMounted, computed } from 'vue'
import { Radio, Spinner } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import LineInput from '@/components/atomic-design/molecules/Inputs/LineInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import Consistency from './components/Consistency.vue'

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
    enable_lower_upper_limits: null,
    lower_limit: null,
    upper_limit: null,
    eager_loads: ['okrxWaypoints']
  })
)

// computed
const measurementTypes = computed(() => [
  { text: 'Num (#)', value: 'number' },
  { text: 'Percentage (%)', value: 'percent' },
  { text: 'Amount ($)', value: 'amount' }
])

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.update(props.okrx)
})
</script>
