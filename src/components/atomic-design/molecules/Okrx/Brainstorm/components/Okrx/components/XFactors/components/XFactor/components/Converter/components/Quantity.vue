<template>
  <div class="grid grid-cols-5 gap-4 mt-3">
    <div class="col-span-1 py-3">Quantity</div>
    <div class="col-span-4">
      <div class="flex gap-2">
        <div v-if="form.frequency == Frequency.Daily" class="flex col-span-2 items-center">
          <Select class="col-span-1" v-model="form.operator" :options="operators" size="sm" />
        </div>
        <div class="flex col-span-2 items-center">
          <Select
            class="col-span-1"
            v-model="form.measurement_type"
            :options="measurementTypes"
            size="sm"
          />
        </div>
        <div class="col-span-2">
          <FormInput
            inputClass="text-sm"
            :form="form"
            field="target_value"
            placeholder="Target Value"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Select } from 'flowbite-vue'

// enum
import Enum from '@/enum'
import Frequency from '@/enum/modules/okrx/Frequency'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})

// computed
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
const measurementTypes = computed(() => {
  const options = [
    { value: Enum.Okrx.OkrxMeasurementType.Number, name: '#' },
    { value: Enum.Okrx.OkrxMeasurementType.Percentage, name: '%' },
    { value: Enum.Okrx.OkrxMeasurementType.Amount, name: '$' }
  ]

  return options
})
</script>
