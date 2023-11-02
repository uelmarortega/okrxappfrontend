<template>
    <div>
      <label for="selects" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">{{
        title
      }}</label>
      <select
        class="appearance-none"
        :class="[{ 'custom-style': style == 2 }, padding, {'style-3': style == 3}, widthSize]"
        :value="modelValue"
        style="font-size: small;"
        @change="onChange(event)"
        :disabled="disabled"
      >
        <option
          v-for="(option, index) in options"
          :key="index"
          :class="[{ 'bg-white text-primary': modelValue === option.value }]"
          style="font-size: small;"
          :value="option.value"
        >
          <slot name="selects" v-bind="option">{{ option.name }}</slot>
        </option>
      </select>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  
  const props = defineProps({
    modelValue: {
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
    title: String,
    style:{
      type:Number,
      default: 1
    },
    for:{
      type:String,
      required:true
    },
    widthSize:{
      type:String,
      default: ''
    },
    disabled:{
      type:Boolean,
      default:false
    }
    
  })
  
  const emits = defineEmits(['update:modelValueFormSelect'])
 
  
  const padding = computed(() => {
    if (props.size === 'sm') {
      return 'py-1'
    } else if (props.size === 'md') {
      return 'py-2.5'
    } else if (props.size === 'lg') {
      return 'py-4'
    }
    return props.size
  })

  const widthSize = computed(() => {
    if(props.widthSize === ''){
      return ''
    } else{
      return props.widthSize
    }
  })
  
  function onChange(newValue) {
    emits('update:modelValueFormSelect', {value:event.target.value, for:props.for})
  }
  
})

const emits = defineEmits(['update:modelValueFormSelect'])


const padding = computed(() => {
  if (props.size === 'sm') {
    return 'py-1'
  } else if (props.size === 'md') {
    return 'py-2.5'
  } else if (props.size === 'lg') {
    return 'py-4'
  }
  return props.size
})

const widthSize = computed(() => {
  if(props.widthSize === ''){
    return ''
  } else{
    return props.widthSize
  }
})

function onChange(newValue) {
  emits('update:modelValueFormSelect', {value:event.target.value, for:props.for})
}
</script>

<style scoped>
.custom-style{
  background-color: transparent;
  border: none;
  
}
.custom-style:hover{
  background-color: ghostwhite;
  border-radius: 10px;
}
.custom-style:focus{
  border-color: #007bff; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
  border-radius: 10px;
}
.style-3{
  border-radius: 10px;
  font-size: small;
  width: 120px;
}
</style>