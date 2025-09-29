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

  function setAIVoice(_voice: Voice) {
    Cookies.set('copilot_voice', _voice)
    voice.value = _voice
  }

  return {
    voice,
    setAIVoice,
  }
})
