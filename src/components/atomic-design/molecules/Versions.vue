<template>
  <button class="cursor-pointer max-w-16 relative text-sm flex items-center z-50 text-gray-700
    bg-white gap-1 px-2 py-1 rounded-md shadow-sm shadow-gray-300 dark:shadow-gray-600" data-canny-changelog>
    <img src="@/assets/logo/okrx-icon.svg">
    <span v-if="!isMinimized">v{{ version }}</span>
  </button>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

// composables
import { useCannySDK } from '@/composables/utils/useCannySDK';

// getting the global version based from package
declare const appVersion: string;
const version = appVersion;

defineProps({
  isMinimized: Boolean
})

const { initChangelog } = useCannySDK()



onMounted(() => {

  initChangelog()
  const handleScroll = () => {
    const changelogIframe = document.getElementById('canny-changelog-iframe')
    if (window.scrollY > 10 && changelogIframe) {
      changelogIframe.style.display = 'none'
    }
  }

  window.addEventListener('scroll', handleScroll)

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
})
</script>