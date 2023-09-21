<template>
  <div class="space-y-1">
    <RadioGroup v-model="form.is_recurring" :options="recuringOptions" name="is-recurring" />
    <div class="w-1/4" v-if="form.is_recurring">
      <Select v-model="form.frequency" :options="frequencyOptions" size="sm" />
    </div>
  </div>
</template>

<script setup lang="ts">
// common lib
// import GetFrequencyString from '~/lib/Schedule/GetFrequencyString'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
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
