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
// npm dependencies
import { computed } from 'vue';

// composables
import useDays from '@/composables/utils/Schedule/useDays';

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

const emit = defineEmits(['update:modelValue', 'change'])

const days = computed(() => useDays().days.value)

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
  emit('change')
}
</script>
