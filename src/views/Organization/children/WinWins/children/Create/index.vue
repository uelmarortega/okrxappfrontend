<template>
  <div>
    <Create :menus="menuItems" :module-name="moduleName" />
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
    link: 'win_wins.create.general'
  }, 
  {
    name: 'Schedule',
    link: 'win_wins.create.schedule'
  }, 
  {
    name: 'Feedback Forms',
    link: 'win_wins.create.feedback_forms'
  }, 
  {
    name: 'Components',
    link: 'win_wins.create.components'
  }, 
]

const moduleName = ref('WIN:WIN Agreement')

</script>
