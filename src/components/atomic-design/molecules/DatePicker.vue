<template>
  <div class="relative" ref="datepicker">
    <div class="relative cursor-pointer select-none" @click="isOpen = !isOpen">
      <div class="absolute top-[20%] left-3 z-10">
        <Fa :icon="['fal', 'calendar']" size="lg" />
      </div>
      <div>
        <div
          class="flex items-center w-full h-[33.2px] sm:text-[13px]text-sm border border-gray-300 rounded-md pl-[40px] pr-[10px]"
          :class="[
            isOpen ? 'ring-2 ring-blue-300' : '',
            date === null ? 'text-gray-500' : 'text-gray-900 '
          ]"
          id="date-string"
        >
          {{ dateFormatString }}
        </div>
      </div>
    </div>

    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="isOpen" class="mt-1 absolute z-10 w-full">
        <VDatePicker
          v-model="date"
          mode="date"
          @dayclick="handleDayClick"
          :title-position="titlePosition"
          :min-date="minDate"
          :max-date="maxDate"
          :expanded="expanded"
          :disabled-dates="disabledDate"
        />
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { onClickOutside } from '@vueuse/core'
import { format } from 'date-fns'
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: String
  },
  titlePosition: {
    type: String,
    default: 'left'
  },
  minDate: {
    type: Date
  },
  maxDate: {
    type: Date
  },
  format: {
    type: String,
    default: 'iiii, MMMM d, yyyy'
  },
  expanded: {
    type: Boolean,
    default: true
  },
  disabledDates: {
    type: Array
  }
})

const emit = defineEmits(['update:modelValue'])

const date = ref(props.modelValue ? new Date(props.modelValue) : null)
const datepicker = ref(null)
const isOpen = ref(false)
const dateFormatString = computed(() => {
  return date.value ? format(date.value, props.format) : 'No Date Selected'
})
const disabledDate = computed(() => {
  return [
    {
      repeat: {
        weekdays: props.disabledDates
      }
    }
  ]
})

onClickOutside(datepicker, () => (isOpen.value = false))

function handleDayClick() {
  if (!date.value) return

  emit('update:modelValue', format(date.value, 'yyyy-MM-dd'))
  isOpen.value = false
}
</script>
