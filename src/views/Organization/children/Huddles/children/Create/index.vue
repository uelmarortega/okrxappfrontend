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
    link: 'huddles.create.general'
  }, 
  {
    name: 'Members',
    link: 'huddles.create.members'
  }, 
  {
    name: 'Schedule',
    link: 'huddles.create.schedule'
  }, 
  {
    name: 'Team Purpose',
    link: 'huddles.create.purpose'
  }, 
  {
    name: 'Misc',
    link: 'huddles.create.misc'
  }, 
]

const moduleName = ref('Huddle')
const moduleList = ref('huddles.list')

</script>
