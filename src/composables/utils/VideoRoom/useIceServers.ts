import { ref } from 'vue'
import axios from 'axios'

export default function useIceServers() {
  const iceServers = ref<RTCIceServer[]>([])

  function fetchIceServers() {
    return new Promise<RTCIceServer[]>((resolve, reject) => {
      if (iceServers.value.length > 0) {
        resolve(iceServers.value)
        return
      }

      axios
        .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/video_rooms/ice_servers/`)
        .then(({ data: { ice_servers } }) => {
          iceServers.value = ice_servers as RTCIceServer[]
          resolve(ice_servers)
        })
        .catch(reject)
    })
  }

  return {
    iceServers,
    fetchIceServers
  }
}
