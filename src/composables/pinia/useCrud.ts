import getSimpleProperties from '@/lib/GetSimpleProperties'
import axios from 'axios'
import { ref } from 'vue'

export default function useCrud(options: {
  allowComplexProps?: boolean
  resource: { identifier: string; path: string }
  seedRelatedModels: ((arg0: any) => void) | null
}) {
  const entries = ref([])
  const subscription_channels = ref([])

  const insert = (entry: { [x: string]: any }) => {
    let found_match = false
    entries.value = entries.value.map((i: { [x: string]: any }) => {
      if (i[options.resource.identifier] == entry[options.resource.identifier]) {
        found_match = true
        return {
          ...i,
          ...(options.allowComplexProps === true ? entry : getSimpleProperties(entry))
        }
      }
      return i
    })

    if (!found_match) {
      entries.value.push(options.allowComplexProps === true ? entry : getSimpleProperties(entry))
    }

    if (options.seedRelatedModels) {
      options.seedRelatedModels(entry)
    }
  }

  const merge = (_entries: any[]) => {
    _entries.map((entry: { [x: string]: any }) => {
      let match_found = false

      entries.value = entries.value.map((i: { [x: string]: any }) => {
        if (i[options.resource.identifier] == entry[options.resource.identifier]) {
          match_found = true
          return {
            ...i,
            ...(options.allowComplexProps === true ? entry : getSimpleProperties(entry))
          }
        }
        return i
      })

      if (!match_found) {
        entries.value.push(options.allowComplexProps === true ? entry : getSimpleProperties(entry))
      }

      if (options.seedRelatedModels) {
        options.seedRelatedModels(entry)
      }
    })
  }

  const remove = (entry: { [x: string]: any }) => {
    entries.value = entries.value.filter(
      (i: { [x: string]: any }) =>
        i[options.resource.identifier] != entry[options.resource.identifier]
    )
  }

  const find = (id: string, params: any, abort_controller: AbortController | null) => {
    return new Promise((resolve, reject) => {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + `/${options.resource.path}/` + id, {
          params,
          signal: abort_controller?.signal
        })
        .then(({ data: { data } }) => {
          resolve(data)
          insert(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const get = ({ params, abort_controller } = {}) => {
    return new Promise((resolve, reject) => {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + `/${options.resource.path}/`, {
          params,
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data }) => {
          merge(data.data)

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const post = (
    form: { post: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(import.meta.env.VITE_BACKEND_URL + `/${options.resource.path}/`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          insert(data)

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const patch = (
    id: string,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null
  ) => {
    return new Promise((resolve, reject) => {
      form
        .patch(import.meta.env.VITE_BACKEND_URL + `/${options.resource.path}/` + id, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          resolve(data)
          insert(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const destroy = (id: string, params: any, abort_controller = null) => {
    return new Promise((resolve, reject) => {
      const object = {}
      object[options.resource.identifier] = id

      axios
        .delete(import.meta.env.VITE_BACKEND_URL + `/${options.resource.path}/` + id, {
          params,
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          remove(object)

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const listen = (id: any) => {
    return new Promise((resolve, reject) => {
      try {
        let channel = subscription_channels.value.find((i: { id: any }) => i.id == id)
        if (!channel) {
          const channel_name = `${options.resource.path}.${id}`

          const private_channel = Echo.private(channel_name)
            .listen('.updated', (e: { model: any }) => {
              insert(e.model)
            })
            .listen('.deleted', (e: { model: any }) => {
              remove(e.model)
            })

          channel = {
            id,
            private_channel
          }

          subscription_channels.value.push(channel)

          private_channel.subscribed(function () {
            resolve(channel)
          })
        } else {
          resolve(channel)
        }
      } catch (error) {
        reject(error)
      }
    })
  }

  return {
    entries,
    subscription_channels,

    // mutations
    insert,
    merge,
    remove,

    // Http methods
    get,
    find,
    post,
    patch,
    delete: destroy,

    // websocket
    listen: listen || listen
  }
}
