<template>
    <div class="flex items-center border-b relative w-full">
      <p
        v-for="(tab, index) in tabs"
        :key="index"
        class="cursor-pointer employment-tab mb-0 px-4 py-4 flex items-center  "
        :class="[{'border-b-[3px] border-sky-400': tab.label === labelSelected},{'border-b-[2px] border-transparent':tab.label !== labelSelected}]"
        @click="showTabPage(tab.label)"
      >
        <Fa v-if="tab.icon" :icon="tab.icon" class="text-gray-400" :class="[{'text-gray-700':tab.label === labelSelected},tab.size]"/>
        <GraphIcon v-else-if="tab.label === 'Waypoints'" :fill="tab.label === labelSelected ? 'dark-gray' : 'gray'" width="14" height="17"/>
        <ConnectionIcon v-else-if="tab.label === 'Connection'" :fill="tab.label === labelSelected ? 'dark-gray' : 'gray'"  width="14" height="17"/>
        <span class="px-2 text-[13px] text-gray-400" :class="{'text-gray-950':tab.label === labelSelected}"> {{ tab.label }}</span> 
      </p>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//related component
import GraphIcon from './components/Graph.vue'
import ConnectionIcon from './components/Connections.vue'

const labelSelected = ref('Status')

const emits = defineEmits(['setTabPage'])

const tabs = ref([
  {
    label: 'Status',
    icon: ['fas', 'signal-bars'],
    size: ''
  },
  {
    label: 'Waypoints',
    icon: null,
    size: null
  },
  {
    label: 'Description',
    icon: ['fa', 'file-lines'],
    size:'text-lg'
  },
  {
    label: 'Settings',
    icon: ['fal', 'cog'],
    size: 'text-xl'
  },
  {
    label: 'Connection',
    icon: null,
    size:null
  },
])

function showTabPage(selected:any){
    labelSelected.value = selected
    emits('setTabPage', selected)
}

</script>