import getSimpleProperties from '@/lib/GetSimpleProperties'
import { authStore } from '@/stores/auth'
import axios from 'axios'
import type { Channel, PresenceChannel } from 'laravel-echo'
import { ref } from 'vue'

export default function useCrud(options: {
  allowComplexProps?: boolean | object | any
  resource: { identifier: string; path: string }
  seedRelatedModels?: ((arg0: any) => void) | null
}) {
  const entries = ref<Array<any>>([])
  const subscription_channels = ref<
    Array<{ id?: number | string; name?: string; private_channel: PresenceChannel }>
  >([])
  const fetch_histories = ref<any[]>([])

  const insert = (entry: { [x: string]: any }) => {
    let found_match = false
    entries.value.map((i: any, index: number) => {
      if (i[options.resource.identifier] == entry[options.resource.identifier]) {
        found_match = true
        const duplicate = { ...entry }
        delete duplicate[options.resource.identifier]
        Object.assign(entries.value[index], {
          ...(options.allowComplexProps === true
            ? duplicate
            : getSimpleProperties(duplicate, options.allowComplexProps))
        })
        // entries.value[index] = {
        //   ...i,
        //   ...(options.allowComplexProps === true
        //     ? entry
        //     : getSimpleProperties(entry, options.allowComplexProps))
        // }
      }
    })

    if (!found_match) {
      entries.value.push(
        options.allowComplexProps === true
          ? entry
          : getSimpleProperties(entry, options.allowComplexProps)
      )
    }

    if (options.seedRelatedModels) {
      options.seedRelatedModels(entry)
    }
  }

  const merge = (_entries: any[]) => {
    _entries.map((entry: { [x: string]: any }) => {
      let match_found = false

      entries.value.map((i: { [x: string]: any }, index: number) => {
        if (i[options.resource.identifier] == entry[options.resource.identifier]) {
          match_found = true
          const duplicate = { ...entry }
          delete duplicate[options.resource.identifier]
          Object.assign(entries.value[index], {
            ...(options.allowComplexProps === true
              ? duplicate
              : getSimpleProperties(duplicate, options.allowComplexProps))
          })
          // entries.value[index] = {
          //   ...i,
          //   ...(options.allowComplexProps === true
          //     ? entry
          //     : getSimpleProperties(entry, options.allowComplexProps))
          // }
        }
      })

      if (!match_found) {
        entries.value.push(
          options.allowComplexProps === true
            ? entry
            : getSimpleProperties(entry, options.allowComplexProps)
        )
      }

      if (options.seedRelatedModels) {
        options.seedRelatedModels(entry)
      }
    })
  }

  const remove = (entry: { [x: string]: any }) => {
    const index = entries.value.findIndex(
      (i: any) => i[options.resource.identifier] == entry[options.resource.identifier]
    )

    if (index != -1) {
      entries.value.splice(index, 1)
    }
  }

  const removeBulk = (ids: number[]) => {
    ids.forEach(id => {
      const index = entries.value.findIndex(
        (entry: any) => entry[options.resource.identifier] === id
      );

      if (index !== -1) {
        entries.value.splice(index, 1);
      }
    });
  };

  const find = (
    id: number | string,
    params?: any,
    abort_controller?: AbortController | null,
    use_fetch_history?: boolean,
    dont_store?: boolean
  ): Promise<any> => {
    return new Promise((resolve, reject) => {
      /**
       * If use_fetch_history is true, we will only fetch the data if the params doesn't exist in the fetch_histories
       * Match the params and it's attributes to avoid duplicate fetches
       */
      if (use_fetch_history) {
        const match = fetch_histories.value.find((i: any) => {
          const found_match =
            JSON.stringify(i) ==
            JSON.stringify({
              id,
              ...params
            })

          return found_match
        })

        if (match) {
          resolve(entries.value.find((i) => i[options.resource.identifier] == id))
          return
        }
      }

      axios
        .get(
          `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/${options.resource.path
          }/` + id,
          {
            params,
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then(({ data: { data } }) => {
          resolve(data)

          if (!dont_store) {
            insert(data)
          }

          if (use_fetch_history) {
            fetch_histories.value.push({
              id,
              ...params
            })
          }
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const get = ({
    params,
    abort_controller,
    use_fetch_history
  }: {
    params?: any
    abort_controller?: AbortController | undefined
    use_fetch_history?: Boolean
  } = {}): Promise<{
    data: any
    meta: any
  }> => {
    return new Promise((resolve: any, reject: any) => {
      /**
       * If use_fetch_history is true, we will only fetch the data if the params doesn't exist in the fetch_histories
       * Match the params and it's attributes to avoid duplicate fetches
       */
      if (use_fetch_history) {
        const match = fetch_histories.value.find((i: any) => {
          const found_match = JSON.stringify(i) == JSON.stringify(params)

          return found_match
        })

        if (match) {
          resolve()
          return
        }
      }

      axios
        .get(
          `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/${options.resource.path
          }/`,
          {
            params,
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then(({ data }) => {
          merge(data.data)

          resolve(data)

          if (use_fetch_history) {
            fetch_histories.value.push(params)
          }
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const post = (form: Form, abort_controller: AbortController | undefined = undefined) => {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          insert(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const patch = (
    id: number,
    form: Form,
    abort_controller: AbortController | null = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      if (immediate) {
        const object = JSON.parse(JSON.stringify(form.data()))
        object[options.resource.identifier] = id
        insert(object)
      }

      form
        .patch(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/` + id, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          resolve(data)

          if (!immediate) {
            insert(data)
          }
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const destroy = (
    id: number,
    params?: any,
    abort_controller: AbortController | null = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      const object: any = {}
      object[options.resource.identifier] = id

      if (immediate) {
        remove(object)
      }

      axios
        .delete(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/` + id, {
          params,
          signal: abort_controller ? abort_controller.signal : undefined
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

  const restore = (
    id: number,
  ) => {
    return new Promise((resolve, reject) => {
      const object: any = {}
      object[options.resource.identifier] = id

      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/${id}/restore`)
        .then(({ data: { data } }) => {
          insert(data)

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const listen = (
    id: Number | String
  ): Promise<{ private_channel: Channel; existing?: Boolean }> => {
    return new Promise((resolve: any, reject: any) => {
      try {
        let channel: any = subscription_channels.value.find((i: any) => {
          return typeof id != 'string' ? i.id == id : i.name == id
        })
        if (!channel) {
          // @ts-ignore
          const _channel_name: any =
            typeof id != 'string'
              ? `organizations.${authStore().currentOrganization?.organization_id}.${options.resource.path
              }.${id}`
              : id

          const private_channel = window.Echo.private(_channel_name)
            .listen('.created', (e: { model: any }) => {
              insert(e.model)
            })
            .listen('.updated', (e: { model: any }) => {
              insert(e.model)
            })
            .listen('.deleted', (e: { model: any }) => {
              console.log('deleted', e.model)
              remove(e.model)
            })

          channel = {
            private_channel
          }

          if (typeof id == 'string') {
            channel.name = id
          } else {
            channel.id = id
          }

          subscription_channels.value.push(channel)

          private_channel.subscribed(function () {
            resolve(channel)
          })
        } else {
          resolve({
            ...channel,
            existing: true
          })
        }
      } catch (error) {
        reject(error)
      }
    })
  }

  /**
   * Sort
   */
  const sort = ({
    sort_data,
    abort_controller
  }: {
    sort_data: Array<object>
    abort_controller?: AbortController
  }) => {
    return new Promise<void>((resolve, reject) => {
      merge(sort_data)

      axios
        .post(
          `${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/sort`,
          {
            sort_data: sort_data.map((i: any) => ({ ...i, id: i[options.resource.identifier] }))
          },
          {
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then(({ data }) => {
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
   * Bulk store
   */
  function bulkStore(form: Form) {
    return new Promise((resolve: any, reject: any) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/bulk_store`)
        .then(({ data }: any) => {
          merge(data.data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  /**
   * Bulk Delete
   */
  const bulkDestroy = (
    ids: number[],
    params?: any,
    abortController: AbortController | null = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      if (immediate) {
        // If immediate is true, remove objects immediately
        removeBulk(ids);
      }

      axios
        .delete(`${import.meta.env.VITE_BACKEND_URL}/api/${options.resource.path}/bulk_destroy`, {
          data: { ids },
          params,
          signal: abortController ? abortController.signal : undefined,
        })
        .then(({ data }) => {
          if (!immediate) {
            // If immediate is true, remove objects after successful deletion
            removeBulk(ids);
          }
          resolve(data);
        })
        .catch((error) => {
          reject(error);
        });
    });
  };

  /**
   * Clear entries
   */
  function clear() {
    entries.value = []
    subscription_channels.value = []
    fetch_histories.value = []
  }

  return {
    entries,
    subscription_channels,
    fetch_histories,

    // mutations
    insert,
    merge,
    remove,
    restore,
    clear,

    // Http methods
    get,
    find,
    post,
    patch,
    delete: destroy,
    sort,
    bulkStore,
    bulkDestroy,

    // websocket
    listen: listen || listen
  }
}
