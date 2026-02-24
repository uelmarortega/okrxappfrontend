<template>
  <div>
    <div class="text-lg mb-3 dark:text-black-400">Virtual Background</div>

    <BackgroundItem
      class="inline-block mr-2"
      :background="background"
      v-for="background in virtualBackgrounds"
      :key="background.label"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// store
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'

// relative components
import BackgroundItem from './components/BackgroundItem.vue'

const virtualBackgrounds = computed(() => {
  return [
    { value: null, label: 'None' },
    { value: DefaultVirtualBackgrounds.systemBlur, label: 'Blur' },
    { value: DefaultVirtualBackgrounds.goTeam1, label: 'GoTeam 1' },
    { value: DefaultVirtualBackgrounds.goTeam2, label: 'GoTeam 2' },
    { value: DefaultVirtualBackgrounds.multiplai1, label: 'Multiplai 1' },
    { value: DefaultVirtualBackgrounds.multiplai2, label: 'Multiplai 2' },
    { value: DefaultVirtualBackgrounds.homeOffice, label: 'Home Office' }
  ]
})
</script>
