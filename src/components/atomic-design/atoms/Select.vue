<template>
  <div>
    <label for="selects" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white" v-if="title">
      {{ title }}
    </label>
    <select id="selects"
      class="py-[0.2rem] disabled:text-gray-700 disabled:bg-gray-200 select-icon border text-gray-900 text-base block w-full no-focus-visible focus:ring-3 focus:ring-blue-200 dark:!bg-black-600 dark:text-white dark:border-gray-600 dark:focus:ring-0"
      :class="[padding, rounded, error]" v-model="inputModel" @change="handleUpdate" :disabled="disabled">
      <option value="" disabled hidden>{{ placeholderLabel }}</option>
      <option v-for="(option, index) in options" :key="index"
        :class="[{ 'bg-white text-primary dark:bg-black-700 dark:text-white': value === option.value }]" :value="option.value"
        :disabled="option.value === null">
        <slot name="selects" v-bind="option">{{ option.label }}</slot>
      </option>
    </select>
    <HasError v-if="form" :form="form" :field="field" />
  </div>
</template>

<script setup>
import { HasError } from 'vform/src/components/tailwind'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  options: {
    type: Array,
    required: true
  },
  size: {
    type: String,
    default: 'md'
  },
  hasError: {
    type: Boolean,
    default: false
  },
  form: Object,
  field: String,
  title: String,
  hasAppended: Boolean,
  disabled: Boolean,
})

const inputModel = ref()
const emits = defineEmits(['update:modelValue', 'change'])

const value = computed(() => {
  if (props.form && props.field) {
    return props.form[props.field]
  } else {
    return props.modelValue
  }
})

const placeholderLabel = computed(() => {
  const firstOption = props.options[0]
  return firstOption && firstOption.value === null ? firstOption.label : 'Select an option'
})

const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-[0.375rem]'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
  return
})

const rounded = computed(() => {
  if (props.hasAppended) {
    return ' rounded-l-md'
  } else {
    return ' rounded-lg no-focus'
  }
})

const error = computed(() => {
  if ((props.form && props.field && props.form.errors.has(props.field)) || props.hasError) {
    return 'border-red-500'
  } else {
    return 'border-gray-300'
  }
})

function handleUpdate(event) {
  emits('change', event.target.value)
  if (props.form && props.field) {
    props.form[props.field] = event.target.value
    if (props.form.errors.has(props.field)) {
      props.form.errors.clear(props.field)
    }
  } else {
    emits('update:modelValue', event.target.value)
  }
}

watch(
  () => value.value,
  (value) => {
    inputModel.value = value
  },
  { immediate: true }
)
</script>

<style type="scss" scoped>
.select-icon {
  background: #fff url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E") no-repeat right 0.75rem center/8px 10px;
}

.no-focus-visible:focus-visible {
  outline: none !important;
}
</style>
