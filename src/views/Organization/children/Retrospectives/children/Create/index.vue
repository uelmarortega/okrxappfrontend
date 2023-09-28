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

const menuItems = ref<{ name: String; link: String }[]>([])
menuItems.value = [
  {
    name: 'General',
    link: 'retrospectives.create.general'
  },
  {
    name: 'Participants',
    link: 'retrospectives.create.participants'
  },
  {
    name: 'Retro Format',
    link: 'retrospectives.create.retro_format'
  },
  {
    name: 'Misc',
    link: 'retrospectives.create.misc'
  }
]

const moduleName = ref('Retro Board')
</script>
