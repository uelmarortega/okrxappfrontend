<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" :module-list="moduleList" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue' 

// common components
import Create from '@/components/atomic-design/molecules/Create/index.vue'


const menuItems = ref<{name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'one_on_ones.create.general'
  }, 
  {
    name: 'Schedule',
    link: 'one_on_ones.create.schedule'
  }, 
  {
    name: 'Macro',
    link: 'one_on_ones.create.macro'
  }, 
]

const moduleName = ref('1:1 Meeting Room')
const moduleList = ref('one_on_ones.list')

</script>
