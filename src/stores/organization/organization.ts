import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { coreValueStore } from '../core_value/core_value'
import axios from 'axios'

export const organizationStore = defineStore('organization', () => {
  const crud = useCrud({
    resource: {
      identifier: 'organization_id',
      path: 'organizations'
    },
    allowComplexProps: true,
    seedRelatedModels: (organization) => {
      if (organization.core_values) {
        coreValueStore().insert(organization.core_values)
      }
    }
  })

  // methods
  function acknowledgeBrand(file_key: string) {
    return new Promise((resolve, reject) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/organizations/update_brand`, {
          file_key: file_key
        })
        .then(({ data: { data } }: any) => {
          organizationStore().insert(data)

          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  async function removeBrand() {
    await axios
      .delete(`${import.meta.env.VITE_BACKEND_URL}/api/organizations/remove_brand`)
      .then(({ data: { data } }: any) => {
        organizationStore().insert(data)
      })
  }

  return {
    ...crud,
    acknowledgeBrand,
    removeBrand
  }
})
