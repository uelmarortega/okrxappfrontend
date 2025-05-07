<template>
  <div class="grid grid-cols-5 gap-4 mt-3">
    <div class="col-span-1 py-3 dark:text-black-400">Quantity</div>
    <div class="col-span-4">
      <div class="flex w-[300px]">
        <!-- @vue-ignore -->
        <Radio v-model="form.is_target_value_range" :value="false" label="Single target value" />
        <!-- @vue-ignore -->
        <Radio v-model="form.is_target_value_range" :value="true" label="Range target value" />
      </div>
      <div class="grid grid-cols-8 space-x-3">
        <Select
          class="col-span-1"
          v-model="form.measurement_type"
          :options="measurementTypes"
          size="sm"
        />
        <div v-if="form.is_target_value_range == 1" class="flex col-span-3 items-center">
          <FormInput
            class="grow"
            inputClass="text-sm"
            :form="form"
            field="start_value"
            placeholder="From X value"
          />
          <div class="ml-2">To</div>
        </div>
        <div class="col-span-3">
          <FormInput
            inputClass="text-sm"
            :form="form"
            field="target_value"
            :placeholder="form.is_target_value_range == 1 ? 'to Y value' : 'Target Value'"
          />
        </div>
      </div>
      <div class="my-3 flex dark:text-black-400">
        <Toggle v-model="form.enable_stretch_target" /> Add stretch target
      </div>
      <div v-if="form.enable_stretch_target == 1" class="grid grid-cols-8 space-x-3 mb-3">
        <div class="flex col-span-3 items-center">
          <FormInput
            class="grow"
            inputClass="text-sm"
            :form="form"
            field="stretch_target_from"
            placeholder="X"
          />
          <div class="ml-2">To</div>
        </div>
        <div class="col-span-3">
          <FormInput inputClass="text-sm" :form="form" field="stretch_target_to" placeholder="Y" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Radio, Select, Toggle } from 'flowbite-vue'

// enum
import Enum from '@/enum'

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})

// computed
const measurementTypes = computed(() => {
  const options = [
    { value: Enum.Okrx.OkrxMeasurementType.Number, name: '#' },
    { value: Enum.Okrx.OkrxMeasurementType.Percentage, name: '%' },
    { value: Enum.Okrx.OkrxMeasurementType.Amount, name: '$' }
  ]

  return options
})
</script>
