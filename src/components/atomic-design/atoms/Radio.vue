<template>
  <div class="flex items-center">
    <input
      type="radio"
      :value="value"
      :id="idProp"
      :name="name"
      :required="required"
      class="w-4 h-4 text-blue-600 bg-white border-gray-500 focus:ring-blue-300 focus:ring-[3px] focus:ring-offset-0 disabled:bg-gray-200 disabled:checked:bg-blue-300"
      :disabled="disabled || readonly"
      :checked="checked"
      @change="$emit('update:modelValue', $event.target.value)"
    />
    <label
      v-if="$slots.default"
      :for="idProp"
      class="ml-2 text-[.875rem] font-normal leading-normal text-gray-700 grow"
    >
      <slot />
    </label>
  </div>
</template>

<script setup>
defineProps({
  modelValue: [String, Number, Boolean],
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
