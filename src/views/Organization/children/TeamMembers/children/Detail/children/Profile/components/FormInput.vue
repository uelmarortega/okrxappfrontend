<template>
    <div>
      <Input
        v-model="form[field]"
        class="custom-style h-9"
        :class="[{'border-danger' : form.errors && form.errors.has(field) }, {'custom-style-disable-hover' : hideHover }]"
        :type="type"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :readonly="readonly"
        :name="field"
      />
      <div
        class="text-danger text-base text-center w-full py-2 mt-2 rounded bg-danger/[.15]"
        v-if="form.errors && form.errors.has(field)"
      >
        {{ form.errors.get(field) }}
      </div>
    </div>
  </template>
  <script setup>
  // dependencies
  
  // atoms
  import Input from '@/components/atomic-design/atoms/Input.vue'
  
  const pros = defineProps({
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
    hideHover:{
      type: Boolean,
      default: false
    }
  })
  </script>
<style scoped>
.custom-style{
    background-color: transparent;
    border: none;
}
.custom-style:hover{
    background-color: ghostwhite;
}
.custom-style:focus{
    border-color: #007bff; /* Change the border color when in focus */
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
.custom-style-disable-hover:hover{
    background-color: transparent;
}
input,
input::placeholder {
    font: 13px sans-serif;
    color: black;
}
</style>
  