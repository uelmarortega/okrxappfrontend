<template>
  <div class="flex items-center">
    <div class="p-1">
      <Fa :icon="['fal', 'pen-to-square']"
        class="text-gray-600 cursor-pointer border-none outline-none hover:text-indigo-500 dark:hover:text-white dark:text-black-400"
        v-tippy="'Keep Notes'" @click="generalNotesShow" />
    </div>

    <GeneralNotesPanel ref="generalNotesRef" />
  </div>

</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';
//related components
import GeneralNotesPanel from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/index.vue'

const generalNotesRef = ref()

function generalNotesShow() {
  generalNotesRef.value.generalNotesShow()
}





</script>