<template>
  <div class="space-y-1">
    <template v-for="option in recuringOptions" :key="option">
      <div class="flex space-x-0.5">
        <Radio name="default radio" v-model="form.is_recurring" :value="option.value" :checked="form.is_recurring === true">
          <label>{{ option.text }}</label>
        </Radio>
      </div>
    </template>
    <div class="w-1/4">
      <Select v-model="form.frequency" :options="frequencyOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
// common lib
// import GetFrequencyString from '~/lib/Schedule/GetFrequencyString'
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import { computed } from 'vue'

// relative components
// import FrequencySetter from './components/FrequencySetter'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  isDefaultWeekDays: {
    type: Boolean
  },
  isDefaultWeekly: {
    type: Boolean
  },
  isDefaultForthnightly: {
    type: Boolean
  }
})

const frequencyOptions: any = computed(() => {
  return [
    { label: 'Daily', value: 'day' },
    { label: 'Every Weekday', value: 'every-weekday' },
    { label: 'Weekly', value: 'week' },
    { label: 'Monthly', value: 'month' },
    { label: 'Yearly', value: 'year' }
  ]
})

const recuringOptions: any = computed(() => {
  return [
    { text: 'Does not repeat', value: false },
    { text: 'Repeat', value: true }
  ]
})
</script>
