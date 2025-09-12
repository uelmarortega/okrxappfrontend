// npm dependencies
import { defineStore } from 'pinia'
import { ref } from 'vue'
import Cookies from 'js-cookie'

enum Voice {
  Alloy = 'alloy',
  Ash = 'ash',
  Coral = 'coral',
  Fable = 'fable',
  Onyx = 'onyx',
  Nova = 'nova',
  Sage = 'sage',
  Shimmer = 'shimmer',
  Verse = 'verse',
}

export const copilotStore = defineStore('copilot', () => {
  const voice = ref<Voice>(Cookies.get('copilot_voice') as Voice || Voice.Verse)
  const chatPosition = ref({ x: window.innerWidth - 445, y: window.innerHeight - 655 })

  function setAIVoice(_voice: Voice) {
    Cookies.set('copilot_voice', _voice)
    voice.value = _voice
  }

  function setChatPosition(position: { x: number; y: number }) {
    chatPosition.value = position
  }

  function getDefaultPosition() {
    return { x: window.innerWidth - 445, y: window.innerHeight - 655 }
  }

  return {
    voice,
    chatPosition,
    setAIVoice,
    setChatPosition,
    getDefaultPosition
  }
})
