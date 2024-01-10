<template>
  <div>
    <label class="absolute text-sm px-3 mt-1 text-gray-500" v-if="showPlaceHolder">Selected Team</label>
    <FormInput
        class="w-[300px]"
        :form="form"
        :field="'team_name'"
        :placeholder="'Search Team'"
        :noBorder="true"
        :add-class="classFormat"
        @change="revertForm"
    />
</div>  
</template>
<script setup lang="ts">
//npm
import {computed, ref, watch} from 'vue'
//related components
import FormInput from './components/FormInput.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';


const selectedHuddle = computed(() => {
  return goalCanvasStore().current_item
})

const form = ref<Form>(
  new Form({
    team_name: ''
  })
)

const showPlaceHolder = computed(() => {
  return selectedHuddle.value !== undefined
})

const classFormat = computed(() => {
  return showPlaceHolder.value ? 'h-[50px] pt-5' : 'h-[50px]' 
})

function revertForm(){
  form.value.team_name = selectedHuddle.value.team_name
}

watch(
  () => selectedHuddle.value,
  () => {
    if(selectedHuddle.value){
      form.value.team_name = selectedHuddle.value.team_name
    }
  }
)
</script>
