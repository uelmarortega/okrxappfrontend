<template>
  <div>
    <div class="mb-2">
      <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Period of coaching</label>
    </div>
    <div class="period-covered flex items-center w-full">
      <!-- <FormInput inputClass="text-md !h-[37.9px]" :form="form" field="coaching_period_start_date" type="date"
        @change="handleChange" :disabled="isAcknowledged"/> -->
      <DatePicker id="coaching_period_start_date" inputClass="!h-[37.9px] pb-1" :form="form" :disabled="isAcknowledged" field="coaching_period_start_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" :handleChange="handleChange" isFormInput/>
      <div class="p-2">
        <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
      </div>
      <!-- <FormInput inputClass="text-md !h-[37.9px]" :form="form" field="coaching_period_end_date" type="date"
        @change="handleChange"  :disabled="isAcknowledged" /> -->
      <DatePicker id="coaching_period_end_date" inputClass="!h-[37.9px] pb-1"  :form="form" :disabled="isAcknowledged" field="coaching_period_end_date" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" :handleChange="handleChange" isFormInput/>
    </div>
    <div class="text-sm text-danger mt-1">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { parseISO } from 'date-fns';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// common components
// import FormInput from '@/components/atomic-design/molecules/FormInput.vue'
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  oneOnOneSession: {
    type: Object
  },
  form: {
    type: Object,
    required: true
  },
  session: {
    type: Object
  },
  isAcknowledged: {
    type: Boolean,
    required: true
  }
})

const emits = defineEmits(['storeSession', 'updateSession'])
const errorMessage = ref()
function validateDates() {
  try {
    var start_date = parseISO(props.form.coaching_period_start_date)
    var end_date = parseISO(props.form.coaching_period_end_date)

    if (start_date.getTime() > end_date.getTime()) {
      errorMessage.value = 'Start date should not be greater than the end date.'
    } else {
      errorMessage.value = null
      return true
    }
  } catch (err) {
    errorMessage.value = null
  }
}

function handleChange() {
  if (validateDates()) {
    if (!props.session) {
      emits('storeSession')
    } else {
      setTimeout(() => {
        emits('updateSession')
      }, 100)
    }
  }
}
</script>