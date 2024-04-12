
import { defineStore } from 'pinia'
import axios from 'axios'
import { okrxStore } from './okrx'
import { ref } from 'vue'

export const okrxTemplateStore = defineStore('okrx_template', () => {

  const template_scope = ref<string>('')
  const industryIds = ref<Array<number>>([])
  const jobFamilyIds = ref<Array<number>>([])
  const positionIds = ref<Array<number>>([])

  const fetchTemplate = ({
    params,
    abort_controller,
  }: {
    params?: any
    abort_controller?: AbortController | undefined
  } = {}): Promise<{
    data: any
    meta: any
  }> => {
    return new Promise((resolve: any, reject: any) => {

      axios
        .get(
          `${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/okrxs/fetch_templates/`,
          {
            params,
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then(({ data }) => {
          okrxStore().merge(data.data)

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }
  /**
   * Listen to Broadcast Channel
   */
  return {
    template_scope,
    industryIds,
    jobFamilyIds,
    positionIds,
    fetchTemplate
  }
})
