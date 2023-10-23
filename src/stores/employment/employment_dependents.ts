import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'

export const employmentDependentStore = defineStore('employment_dependents', () => {
  
  
  const crud = useCrud({
    resource: {
      identifier: 'employment_dependent_id',
      path: 'employment_dependents'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })

  const remove = (entry: { [x: string]: any }) => {
    const index = crud.entries.value.findIndex((i: any) => i['employment_dependent_id'] == entry['employment_dependent_id'])

    if (index && index != -1) {
      crud.entries.value.splice(index, 1)
   }
  }

  const deleteDependents = (id: number, params?: any, abort_controller = null) => {
    return new Promise((resolve, reject) => {
      const object = {}
      object['employment_dependent_id'] = id

      axios
        .delete(import.meta.env.VITE_BACKEND_URL + `/api/employment_dependents/` + id, {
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


  return {
    ...crud,
    deleteDependents
  }
})
