import useCrud from '@/composables/pinia/useCrud'
import { defineStore} from 'pinia'


export const profileStore = defineStore('profile', () => {

  const crud = useCrud({
    resource: {
      identifier: 'profile_id',
      path: 'users'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })
  
  const update  = (
    id: number,
    user_id: number,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      if (immediate) {
        const object = {profile: {...form.data()} }
        object['user_id'] = user_id
        crud.insert(object)
      }
      form
        .patch(import.meta.env.VITE_BACKEND_URL + `/api/profile/` + id, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          resolve(data)
          //console.log(data)
           crud.insert({user_id:user_id, profile:data})
        })
        .catch((error) => {
         
          reject(error)
        })
    })
  }

  const changePassword  = (
    id: number,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      form
        .patch(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/password_change`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  

  return {
    ...crud,
    update,
    changePassword
  }
})
