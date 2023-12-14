import { ref } from 'vue'
import axios from 'axios'

export default function useJanusTokenGenerator() {
  const janusToken = ref<string>()

  function generateJanusToken() {
    return new Promise<string>((resolve, reject) => {
      if (janusToken.value) {
        // check if the token is still valid
        const now = new Date()
        const token_parts = janusToken.value.split(',')
        const token_timestamp = parseInt(token_parts[0]) * 1000

        if (now.getTime() < token_timestamp) {
          resolve(janusToken.value)
          return
        }
      }
      axios
        .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/video_rooms/generate_janus_token/`)
        .then(({ data: { janus_token } }) => {
          janusToken.value = janus_token
          resolve(janus_token)
        })
        .catch(reject)
    })
  }

  return {
    janusToken,
    generateJanusToken
  }
}
