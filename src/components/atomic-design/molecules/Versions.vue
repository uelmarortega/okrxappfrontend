<template>
  <div class="fixed bottom-3 right-3">
    <button class="cursor-pointer max-w-16 relative text-sm flex items-center z-50 text-gray-700
    bg-white gap-1 px-2 py-1.5 rounded-md shadow-sm shadow-gray-300">
      <img src="@/assets/logo/okrx-icon.svg">
      v{{ appVersion }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'



// Assign the environment variable value to a ref
const appVersion = ref(import.meta.env.VITE_APP_VERSION || '1.0.0')

// composables
import { useCannySDK } from '@/composables/utils/useCannySDK';

// stores
import { cannyStore } from '@/stores/canny'

const { initChangelog } = useCannySDK()

onMounted(() => {

  cannyStore().fetchSSOToken()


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