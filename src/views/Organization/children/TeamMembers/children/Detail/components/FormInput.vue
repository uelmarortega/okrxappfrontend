<template>
    <div>
      <Input
        v-model="form[field]"
        class="custom-style"
        :class="[{'custom-style-disable-hover':hideHover },  `${addClass}`,{'border-rose-600':form.errors && form.errors.has(field)},{'no-padding' :noPadding},{'no-border': noBorder}]"
        :type="type"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :readonly="readonly"
        :name="field"
        ref="inputField"
        :disabled="disabled"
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
  //npm
  import { ref } from 'vue';

  // atoms
  import Input from '@/components/atomic-design/atoms/Input.vue'

  const props = defineProps({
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
    },
    addClass:{
      type: String,
      default: 'h-9'
    },
    noPadding:{
      type: Boolean,
      default: false
    },
    noBorder:{
      type: Boolean,
      default: false
    },
    disabled:{
      type: Boolean,
      default: false
    }
  })

  const inputField=ref()

  function focusVisible(){
    inputField.value.focus()
  }
  
  defineExpose({
    focusVisible
  })
  </script>
  <style scoped>
  .custom-style{
    background-color: transparent;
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
  
  .custom-style:disabled{
    background-color: #E8E9EE;
  }
  .custom-style-disable-hover:disabled{
    background-color: #E8E9EE;
  }
  
  input,
  input::placeholder {
    font: 13px sans-serif;
    color: black;
  }
  .no-padding{
    padding: 2px
  }
  .no-border{
    border: none;
  }
  </style>
