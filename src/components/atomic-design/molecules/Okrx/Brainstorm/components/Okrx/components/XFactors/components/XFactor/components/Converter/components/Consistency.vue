<template>
  <div class="grid grid-cols-5 gap-4 mt-3">
    <div class="col-span-1 py-3 dark:text-black-400">Consistency</div>
    <div class="col-span-4">
      <div class="flex w-[300px]">
        <div v-for="frequency in frequencies" :key="frequency.name" class="mr-4">
          <!-- @vue-ignore -->
          <Radio v-model="form.frequency" :label="frequency.name" :value="frequency.value" />
        </div>
      </div>
      <div class="my-3 flex" v-if="form.frequency == 'daily'">
        <Toggle v-model="form.enable_lower_upper_limits" />
        <div class="dark:text-black-400">
          Set XFactor Lower and Upper Limit
          <Fa
            v-tippy="'Lower and Upper Limits is a special for daily XFactor.'"
            class="text-primary dark:text-black-400"
            :icon="['fa', 'info-circle']"
          />
        </div>
      </div>
      <div v-if="form.enable_lower_upper_limits == 1 && form.frequency == 'daily'">
        <div class="flex mb-3">
          <FormInput class="mr-2" inputClass="text-sm" :form="form" field="lower_limit" />
          <div>
            <div class="dark:text-black-400">Lower Limit</div>
            <div class="text-gray-500 text-sm dark:text-black-400">Set a number less than the target value.</div>
          </div>
        </div>
        <div class="flex">
          <FormInput class="mr-2" inputClass="text-sm" :form="form" field="upper_limit" />
          <div>
            <div>Upper Limit</div>
            <div class="text-gray-500 text-sm dark:text-black-400">Set a number more than the target value.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Radio, Toggle } from 'flowbite-vue'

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
const frequencies = computed(() => {
  const options = [
    { value: Enum.Okrx.Frequency.Daily, name: 'Daily' },
    { value: Enum.Okrx.Frequency.Weekly, name: 'Weekly' },
    { value: Enum.Okrx.Frequency.Fortnightly, name: 'Fortnightly' },
    { value: Enum.Okrx.Frequency.Monthly, name: 'Monthly' },
    { value: null, name: 'None' }
  ]

  return options
})
</script>
