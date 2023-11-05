import type SoundMeter from '@/lib/SoundMeter'
import { computed, ref, watch } from 'vue'

export default function useSoundMeter() {
  const isSpeaking = ref(false)
  const speakingTimeout = ref<any>()
  const soundMeter = ref<SoundMeter>()

  function setSoundMeter(sound_meter: SoundMeter) {
    soundMeter.value = sound_meter
  }

  const passTheLimit = computed(() => {
    return (soundMeter.value?.volume || 0) > 0.05
  })

  watch(
    () => passTheLimit.value,
    (value) => {
      if (value) {
        isSpeaking.value = true
        clearTimeout(speakingTimeout.value)
        speakingTimeout.value = setTimeout(() => {
          isSpeaking.value = false
        }, 2000)
      }
    }
  )

  return {
    isSpeaking,
    setSoundMeter
  }
}
