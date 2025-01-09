<!-- eslint-disable vue/no-setup-props-destructure -->
<template>
  <div class="space-y-1">
    <RadioGroup v-model="form.is_recurring" :options="recurringOptions" name="is-recurring" />
    <div class="bg-gray-100 p-4 space-y-2" v-if="form.is_recurring">
      <p class="text-[.875rem] leading-normal text-gray-700 font-normal">Repeat Every</p>
      <div class="flex gap-x-2">
        <div class="w-20">
          <Select @change="$emit('change')" :disabled="frequency_selected === 'fortnightly'"
            v-model="form.frequency_number" :options="frequencyNumbers" size="sm" />
        </div>
        <div class="w-26">
          <Select @change="$emit('change')" v-model="frequency_selected" :options="frequency" size="sm" />
        </div>
      </div>
      <DaysInput @change="$emit('change')" v-model="form.frequency_days" v-if="form.frequency === 'week'" />
      <div class="flex flex-col gap-y-1" v-else-if="form.frequency !== 'day'">
        <Radio @change="$emit('change')" name="frequency_on" value="day-of-month" v-model="form.frequency_on">
          On Day <span class="font-bold">{{ format(startDate, 'd') }}</span>
          <span v-if="form.frequency === 'year'">
            of <b>{{ format(startDate, 'MMMM') }}</b>
          </span>
        </Radio>
        <Radio @change="$emit('change')" name="frequency_on" value="day-of-week" v-model="form.frequency_on">
          On the <span class="font-bold">{{ dayOfWeek }}</span>
          <span v-if="form.frequency === 'year'">
            of <b>{{ format(startDate, 'MMMM') }}</b>
          </span>
        </Radio>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Radio from '@/components/atomic-design/atoms/Radio.vue'
import RadioGroup from '@/components/atomic-design/molecules/RadioGroup.vue'
import DaysInput from '@/components/atomic-design/molecules/DaysInput.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import { computed, ref, toRef, watch } from 'vue'
import { format, getWeekOfMonth } from 'date-fns'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const current_frequency = toRef(() => props.form.frequency)
const frequency_selected = ref(current_frequency.value ?? 'week')
const startDate = computed(() => {
  return props.form.start_date ? new Date(props.form.start_date) : new Date()
})

const recurringOptions: any = [
  { text: 'Does not repeat', value: false },
  { text: 'Repeat', value: true }
]

const dayOfWeek = computed(() => {
  let week_of_month = getWeekOfMonth(startDate.value)
  let day_name = format(startDate.value, 'EEEE')

  let weeks = ['First', 'Second', 'Third', 'Fourth', 'Fifth']
  return weeks[week_of_month - 1] + ' ' + day_name
})

const frequency = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Fortnightly', value: 'fortnightly' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' }
]

const frequencyNumbers = computed(() => {
  var numbers = []
  for (var i = 1; i <= 100; i++) {
    numbers.push({ label: i, value: i })
  }
  return numbers
})

watch(
  frequency_selected,
  (selected: string) => {
    if (selected === 'fortnightly') {
      props.form.frequency = 'week'
      props.form.frequency_number = 2
    } else {
      props.form.frequency = selected
    }
  }
)
</script>
