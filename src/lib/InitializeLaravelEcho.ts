import axios from 'axios'
import Echo from 'laravel-echo'
import type { Channel } from 'pusher-js'

export default function InitializeLaravelEcho() {
  /**
   * Echo exposes an expressive API for subscribing to channels and listening
   * for events that are broadcast by Laravel. Echo and event broadcasting
   * allows your team to easily build robust real-time web applications.
   */

  if (window.Echo) {
    window.Echo.disconnect()
  }

  try {
    console.log(import.meta.env.VITE_PUSHER_APP_KEY)
    window.Echo = new Echo({
      broadcaster: 'pusher',
      key: import.meta.env.VITE_PUSHER_APP_KEY,
      cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
      encrypted: true,
      authorizer: (channel: Channel) => {
        return {
          authorize: (socketId: any, callback: any) => {
            axios
              .post(import.meta.env.VITE_API_URL + '/api/broadcasting/auth', {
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
  } catch (e) {
    console.error(e)
  }
}
