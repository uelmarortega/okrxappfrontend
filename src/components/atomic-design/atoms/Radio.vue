<template>
  <div class="flex items-center">
    <input type="radio" :value="value" :id="idProp" :name="name" :required="required"
      class="w-4 h-4 text-indigo-600 bg-white border-gray-500 dark:border-gray-600 focus:ring-blue-300 dark:focus:ring-0 focus:ring-[3px] focus:ring-offset-0 disabled:bg-gray-200 disabled:checked:bg-blue-400 dark:bg-black-600"
      :disabled="disabled || readonly" :checked="modelValue == value || checked"
      @change="$emit('update:modelValue', $event.target.value)" />
    <label v-if="$slots.default" :for="idProp"
      class="ml-2 text-[.875rem] font-normal leading-normal text-gray-700 grow dark:text-black-400">
      <slot />
    </label>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {},
  checked: Boolean,
  disabled: Boolean,
  name: {
    type: String,
    default: 'radio-component'
  },
  value: {
    type: [String, Number, Boolean],
    required: true
  },
  idProp: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean
  }
})
</script>
