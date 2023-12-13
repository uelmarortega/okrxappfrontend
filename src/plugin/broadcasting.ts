import axios from 'axios'
import Echo from 'laravel-echo'
import type { Channel } from 'pusher-js'

declare global {
  interface Window {
    Echo: Echo
  }
}

export default {
  install: () => {
    const disconnect = () => {
      if (window.Echo) {
        window.Echo.disconnect()
      }
    }

    const initialize = () => {
      disconnect()

      window.Echo = new Echo({
        broadcaster: 'pusher',
        key: import.meta.env.VITE_PUSHER_APP_KEY,
        cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
        encrypted: true,
        authorizer: (channel: Channel) => {
          return {
            authorize: (socketId: string, callback: Function) => {
              axios
                .post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/broadcasting/auth`, {
                  socket_id: socketId,
                  channel_name: channel.name
                })
                .then((response) => {
                  callback(false, response.data)
                })
                .catch((error) => {
                  callback(true, error)
                })
            }
          }
        }
      })
    }

    initialize()
  }
}
