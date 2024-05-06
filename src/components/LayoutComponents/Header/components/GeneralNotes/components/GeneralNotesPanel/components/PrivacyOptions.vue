<template>
  <div class="flex pt-5 px-5 align-items-center">
    <CheckBox :modelValue="all" @update:model-value="updatePrivacy('all', $event)" class="pr-3" >All</CheckBox> 
    <CheckBox  :modelValue="shared" @update:model-value="updatePrivacy('private', $event)"  class="pr-3">Private</CheckBox> 
    <CheckBox  :modelValue="privateOption" @update:model-value="updatePrivacy('shared', $event)">Shared</CheckBox> 
  </div>
</template>
<script setup lang="ts">
//npm
import {  ref} from 'vue'
// common components
import CheckBox from '@/components/atomic-design/atoms/Checkbox.vue'


const all = ref(false)
const shared = ref(false)
const privateOption = ref(false)

const emit = defineEmits(['updatePrivacy'])

const updatePrivacy = (option: string, isChecked: boolean) => {
  if(option === 'private' && isChecked){
    all.value = false
    shared.value = isChecked
    privateOption.value = !isChecked
    emit('updatePrivacy','private')

  } else if(option === 'shared' && isChecked){
    all.value = false
    shared.value = !isChecked
    privateOption.value = isChecked
    emit('updatePrivacy','shared')
  } else if(option === 'all' && isChecked) {
    all.value = isChecked
    shared.value = false
    privateOption.value = false
    emit('updatePrivacy','')
  }else{
    emit('updatePrivacy','')
  }
 
  
};


</script>