<template>
  <div class="flex gap-x-2">
    <Day
      @click="setAsActive(day)"
      :day="day"
      :isActive="isActive(day)"
      :readOnly="readOnly"
      v-for="(day, index) in days"
      :key="index"
    />
  </div>
</template>

<script setup>
import Day from '@/components/atomic-design/atoms/Day.vue'

const props = defineProps({
  modelValue: {
    type: Array,
    required: true
  },
  readOnly: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const days = [
  { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
  { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
  { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
  { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
  { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
  { alias: 'Sa', name: 'Saturday', day_of_week: 'day-7' },
  { alias: 'Su', name: 'Sunday', day_of_week: 'day-1' }
]

function isActive(currentDay) {
  return props.modelValue.find((day) => day.name == currentDay.name) != null
}

function setAsActive(day) {
  if (props.readOnly) {
    return
  }

  if (isActive(day)) {
    if (props.modelValue.length > 1) {
      emit(
        'update:modelValue',
        props.modelValue.filter((i) => i.name != day.name)
      )
    }
  } else {
    props.modelValue.push(day)
  }
}
</script>
