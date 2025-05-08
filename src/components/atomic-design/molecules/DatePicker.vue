<template>
  <div class="relative" ref="datepicker">
    <div class="relative cursor-pointer select-none" @click="!props.disabled && (isOpen = !isOpen)">
      <div class="absolute left-3" :class="isStaticStyle ? 'top-0' : ' top-[17%]'">
        <Fa :icon="['fal', 'calendar']" class="dark:text-black-400" size="md" />
      </div>
      <div>
        <div id="date-string" class="flex items-center w-full text-base border rounded-md pl-[40px] pr-[10px] dark:text-white dark:border-gray-600" :class="[
      isOpen ? 'ring-2 ring-primary' : '',
      date === null ? 'text-gray-500' : 'text-gray-900 ',
      form.errors.has(field) ? 'border-red-500' : 'border-gray-300',
      isStaticStyle ? 'h-[21.2px]' : 'h-[33.2px]',
      isFormInput ? 'bg-white dark:!bg-black-600' : '',
      inputClass,
      props.disabled ? 'text-slate-400 cursor-not-allowed bg-gray-100' : ''
    ]">
          {{ dateFormatString }}
        </div>
      </div>
    </div>

    <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isOpen" class="mt-1 absolute z-10 w-full" :class="isStaticStyle ? 'right-[7rem]' : ''">
        <VDatePicker v-model="date" mode="date" :title-position="titlePosition" :min-date="minDate" :max-date="maxDate"
          :expanded="expanded" :disabled-dates="disabledDate" :is-dark="isDark"/>
      </div>
    </Transition>
    <HasError :form="form" :field="field" />
  </div>
</template>

<script setup>
import { HasError } from 'vform/src/components/tailwind'

import { onClickOutside } from '@vueuse/core'
import { format as vformat } from 'date-fns'
import { computed, ref, toRef } from 'vue'

//store
import { useThemeStore } from '@/stores/theme/theme';

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  field: {
    type: String,
    required: true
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
  placeholder: {
    type: String,
    default: 'No Date Selected'
  },
  disabledDates: {
    type: Array
  },
  inputClass: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  isStaticStyle: Boolean,
  isFormInput: Boolean,
  handleChange: Function,
})

const emit = defineEmits(['dayClick'])
const isDark = computed(() => useThemeStore().theme === "dark")

const date = computed({
  get() {
    let dateValue = props.field.split('.').reduce((o, i) => o[i], props.form)

    return dateValue ? new Date(dateValue) : null
  },
  set(value) {
    if (!value) return
    let modelValue = getModelValue()

    modelValue.value = vformat(value, 'yyyy-MM-dd')

    emit('dayClick', vformat(value, 'yyyy-MM-dd'))

    // optional if datepicker has handleChange event
    if (props.handleChange) {
      props.handleChange(modelValue.value)
    }


    isOpen.value = false
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  }
})

const datepicker = ref(null)
const isOpen = ref(false)
const dateFormatString = computed(() => {
  return date.value ? vformat(date.value, props.format) : props.placeholder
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

const getModelValue = () => {
  if (!props.field.includes('.')) {
    return toRef(props.form, props.field)
  }

  let [a, b] = props.field.split('.')

  return toRef(props.form[a], b)
}
</script>
