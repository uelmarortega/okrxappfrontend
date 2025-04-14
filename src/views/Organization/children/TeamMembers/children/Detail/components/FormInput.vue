<template>
  <div>
    <Input
      v-model="form[field]"
      class="h-9 dark:bg-black-600 dark:focus:ring-1 dark:focus:ring-primary dark:placeholder:text-white"
      :class="[
        { 'custom-style-disable-hover': hideHover },
        { 'border-rose-600': form.errors && form.errors.has(field) },
        { 'no-padding': noPadding },
        { 'no-border': noBorder },
        addClass
      ]"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :readonly="readonly"
      :name="field"
    />
    <div
      class="text-danger text-base w-full py-2 mt-[-10px] rounded"
      v-if="form.errors && form.errors.has(field)"
    >
      {{ form.errors.get(field) }}
    </div>
  </div>
</template>
<script setup>
// atoms
import Input from '@/components/atomic-design/atoms/Input.vue'

defineProps({
  form: {
    type: Object,
    required: true
  },
  field: {
    type: String,
    required: true
  },
  placeholder: {
    type: String
  },
  type: {
    type: String,
    default: 'text'
  },
  autocomplete: {
    type: String,
    default: 'off'
  },
  readonly: {
    type: Boolean
  },
  hideHover: {
    type: Boolean,
    default: false
  },
  addClass: {
    type: String,
    default: 'h-9'
  },
  noPadding: {
    type: Boolean,
    default: false
  },
  noBorder: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

// const inputField = ref()

// function focusVisible() {
//   inputField.value.focus()
// }
</script>
<style scoped>
input,
input::placeholder {
  font: 13px sans-serif;
  color: black;
}

.no-padding {
  padding: 2px;
}

.no-border {
  border: none;
}
</style>
