<template>
  <div class="mx-auto max-w-[800px] py-6">
    <div class="font-semibold mb-4 dark:text-black-400">Describe your Xfactor</div>

    <div class="mb-3">
      <div class="text text-gray-700 mb-2 dark:text-black-400">Short Name</div>
      <FormInput size="sm" :form="form" field="xfactor_statement" />
    </div>
    <div class="mb-3">
      <div class="text text-gray-700 mb-2 dark:text-black-400">
        Xfactors are used to measure things you can directly influence.
        <Fa class="text-primary dark:text-white" :icon="['fal', 'info-circle']" />
      </div>

      <LineInput :form="form" field="action" placeholder="Verb (e.g. deliver)" />
      <div class="flex items-center">
        <div class="border-r dark:border-r-gray-600 relative">
          <LineInput :form="form" field="target_value" :inputClass="`!${targetValueInputLeftPadding}`"
            placeholder="Quantity (e.g. 5)" />

          <div v-if="form.frequency != null" class="absolute top-[17px]">
            <Dropdown align="left">
              <template #trigger>
                <div class="text-sm px-1 rounded bg-gray-100 cursor-pointer dark:bg-black-800 dark:text-white">
                  {{ operatorLabel?.name }}
                </div>
              </template>

              <template #content>
                <button @click="form.operator = operator.value" class="cursor-pointer hover:bg-gray-100 p-1 w-full text-left"
                  :class="index < operators.length - 1 ? 'border-b' : ''" v-for="(operator, index) in operators"
                  :key="operator.value">
                  {{ operator.name }}
                </button>
              </template>
            </Dropdown>
          </div>
        </div>
        <div class="px-3 flex border-b grow py-1 border-b-gray-300 dark:border-gray-600">
          <div v-for="measurement_type in measurementTypes" :key="measurement_type.value" class="mr-4">
            <Radio v-model="form.measurement_type" :label="measurement_type.text" :value="measurement_type.value" />
          </div>
        </div>
      </div>
      <LineInput :form="form" field="measure" placeholder="Action (e.g Outbound Calls)" />
      <LineInput :form="form" field="quality" placeholder="Quality (e.g quality standard checklist)" />
    </div>

    <table class="w-full">
      <tr>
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
import { Radio, Spinner } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// enum
import Status from '@/enum/modules/okrx/Status'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import LineInput from '@/components/atomic-design/molecules/Inputs/LineInput.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

// relative components
import Consistency from './components/Consistency.vue'
import Enum from '@/enum'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    xfactor_statement: null,
    current_value: null,
    action: null,
    measure: null,
    quality: null,
    measurement_type: null,
    start_value: null,
    target_value: null,
    enable_stretch_target: null,
    stretch_target_from: null,
    stretch_target_to: null,
    start_date: null,
    end_date: null,
    frequency: null,
    operator: null,
    enable_lower_upper_limits: null,
    maintain_waypoints: false,
    lower_limit: null,
    upper_limit: null,
    eager_loads: ['okrxWaypoints']
  })
)

// computed
const operatorLabel = computed(() => operators.value.find(operator => operator.value == form.value.operator))
const operators = computed(() => {
  const options = [
    { value: Enum.Okrx.Operator.Equal, name: '= (equal to)' },
    { value: Enum.Okrx.Operator.GreaterThan, name: '> (greater than)' },
    { value: Enum.Okrx.Operator.GreaterThanOrEqual, name: '≥ (greater than or equal to)' },
    { value: Enum.Okrx.Operator.LessThan, name: '< (less than)' },
    { value: Enum.Okrx.Operator.LessThanOrEqual, name: '≤ (less than or equal to)' }
  ]

  return options
})
const measurementTypes = computed(() => [
  { text: 'Num (#)', value: 'number' },
  { text: 'Percentage (%)', value: 'percent' },
  { text: 'Amount ($)', value: 'amount' }
])
const targetValueInputLeftPadding = computed(() => {
  if (form.value.frequency != null) {
    switch (form.value.operator) {
      case Enum.Okrx.Operator.Equal:
        return 'pl-[83px]'
      case Enum.Okrx.Operator.GreaterThan:
        return 'pl-[103px]'
      case Enum.Okrx.Operator.GreaterThanOrEqual:
        return 'pl-[165px]'
      case Enum.Okrx.Operator.LessThan:
        return 'pl-[83px]'
      case Enum.Okrx.Operator.LessThanOrEqual:
        return 'pl-[148px]'
    }
  }
  return ''
})

watch(
  () => form.value.frequency,
  (frequency: string) => {
    if (frequency === null) {
      form.value.current_value = 0
    }
  }
)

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
})
</script>
<style lang="scss">
.\!pl-\[83px\] {
  padding-left: 83px !important;
}

.\!pl-\[103px\] {
  padding-left: 103px !important;
}

.\!pl-\[165px\] {
  padding-left: 165px !important;
}

.\!pl-\[148px\] {
  padding-left: 148px !important;
}
</style>