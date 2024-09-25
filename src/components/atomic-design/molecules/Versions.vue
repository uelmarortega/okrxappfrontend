<template>
  <div class="fixed bottom-3 right-3 z-[9999]">
    <button class="cursor-pointer max-w-16 relative text-sm flex items-center z-50 text-gray-700
    bg-white gap-1 px-2 py-1.5 rounded-md shadow-sm shadow-gray-300" data-canny-changelog>
      <img src="@/assets/logo/okrx-icon.svg">
      v{{ appVersion }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

// composables
import { useCannySDK } from '@/composables/utils/useCannySDK';

// getting the global version based from package
declare const __APP_VERSION__: string;
const appVersion = __APP_VERSION__;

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