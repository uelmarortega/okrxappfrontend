import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { Form as FormType } from '@/types/Form/Form'

// stores
import { formFieldStore } from '@/stores/form/form_field'
import { formResponseStore } from './form_response'
import { authStore } from '../auth'

export const formStore = defineStore('form', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_id',
      path: 'forms'
    },
    seedRelatedModels: (form) => {
      if (form.form_fields) {
        formFieldStore().merge(form.form_fields)
      }
    }
  })

  // methods
  function submitResponse(
    form_id: number,
    form: Form,
    abort_controller: AbortController | null = null
  ) {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/forms/${form_id}/submit_response`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          formResponseStore().merge(data)

          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (form_id: number) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.forms.${form_id}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel.listen('.form.updated', (e: { model: any }) => {
          crud.insert(e.model)
        })
        formFieldStore().listen(channel.private_channel)
        formResponseStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as FormType[],
    submitResponse,
    listen
  }
})
