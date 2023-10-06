import { ref } from 'vue'
import MediaDeviceManager from '@/lib/MediaDeviceManager'

export default function useMediaDeviceManager() {
  const mediaDeviceManager = ref<MediaDeviceManager>()
  function initializeMediaDeviceManager() {
    if (mediaDeviceManager.value == null) {
      mediaDeviceManager.value = new MediaDeviceManager()
      mediaDeviceManager.value.initialize()
    }
  }

  return {
    mediaDeviceManager,
    initializeMediaDeviceManager
  }
}
