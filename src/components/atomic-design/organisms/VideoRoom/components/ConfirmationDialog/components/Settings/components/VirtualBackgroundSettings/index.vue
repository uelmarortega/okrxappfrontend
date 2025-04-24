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
    { value: DefaultVirtualBackgrounds.goTeam, label: 'GoTeam' },
    { value: DefaultVirtualBackgrounds.homeOffice, label: 'Home Office' }
  ]
})
</script>
