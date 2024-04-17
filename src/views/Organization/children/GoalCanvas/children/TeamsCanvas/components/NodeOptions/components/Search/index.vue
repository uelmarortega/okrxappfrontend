<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[300px]">
      <template #trigger>
        <label class="absolute text-sm px-3 mt-1 text-gray-500" v-if="selectedHuddle">Selected Team</label>
        <FormInput
            class="w-[300px]"
            :form="form"
            :field="'team_name'"
            :placeholder="'Search Team'"
            :noBorder="true"
            :add-class="classFormat"
            @change="revertForm"
            @click="loaded = true"
        />
      </template>
      <template #content>
        <InfiniteScroll v-if="loaded"  :query="{ search: form.team_name, is_in_chart: 1}"
            :store="huddleStore()" identifier-field="department_id" class="max-h-[350px] bg-white border-t">
            <template v-slot:body="item">
              <!-- Filter departments based on search input -->
              <div class="cursor-pointer px-3 py-1 hover:bg-gray-200" @click="selectTeam(item)">
                <SelectTeam :huddle="item" />
              </div>
            </template>
          </InfiniteScroll>
      </template>
    </Dropdown>
   

</div>             
</template>
<script setup lang="ts">
//npm
import {computed, ref, nextTick, watch} from 'vue'
//related components
import FormInput from './components/FormInput.vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import SelectTeam from './components/SelectTeam.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
//types 
import type { Huddle } from '@/types/Huddle/Huddle';

const loaded = ref(false)
const selectedHuddle = computed(() => {
  return goalCanvasStore().currentItem
})

const teamName = computed(() => {
  return selectedHuddle.value ? selectedHuddle.value.team_name : ''
})

const form = ref<Form>(
  new Form({
    team_name: ''
  })
)



const classFormat = computed(() => {
  return selectedHuddle.value ? 'h-[50px] pt-5' : 'h-[50px]' 
})

const unickZoom = computed(() => {
    return goalCanvasStore().unickZoom
})



function selectTeam(huddle: Huddle){
  form.value.team_name = huddle.team_name
  goalCanvasStore().currentItem = huddle
  nextTick(() =>{
        unickZoom.value.toCenter(`#node-${huddle.huddle_id}`,false, 200)
    })
}

function revertForm(){
  if(form.value.team_name === ''){
    goalCanvasStore().currentItem = null
  }
}

watch(() =>teamName.value, (value) => {
  if(value !==  form.value.team_name){
    form.value.team_name = value
  }
})

</script>
