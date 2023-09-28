<template>
  <div class="grid grid-cols-5 gap-4 mt-3">
    <div class="col-span-1 py-3">
      By When
    </div>
    <div class="col-span-4">
      <div class="flex w-[300px]">
        <Radio v-model="form.is_target_date_range" :value="false" label="Single target date" />
        <Radio v-model="form.is_target_date_range" :value="true" label="Range target value" />
      </div>
      <div class="flex space-x-3">
        <div v-if="form.is_target_date_range == 1" class="flex col-span-3 items-center">
          <FormInput inputClass="text-sm" :form="form" field="start_date" type="date"/>
          <div class="ml-2">To</div>
        </div>
        <div class="col-span-3">
          <FormInput inputClass="text-sm" :form="form" field="end_date" type="date"/>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
import { Radio, Select, Checkbox } from 'flowbite-vue';


// enum
import Enum from '@/enum';

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';

const props = defineProps({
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
    { value: Enum.Okrx.OkrxMeasurementType.Money, name: '$' },
  ];

  return options
})
</script>