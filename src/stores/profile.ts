import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const profileStore = defineStore('profile', () => {

  //state
  const current_member: any = ref(null)
  const memberBase: any = ref(null)
  const missionStatement: any = ref(null)
  const organizations: any = ref(null)
  const currentOrganizationUser: any = ref(null)
  
  
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: 'users'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })

  //actions
  const fetchOne = (user_id:any, query:any) => {
    crud.find(user_id,query).then(function(data){
      current_member.value = data
      memberBase.value = data?.profile
      organizations.value = data?.organizations
      currentOrganizationUser.value = data?.currentOrganizationUser

    })
  }

  return {
    fetchOne,
    current_member,
    memberBase,
    organizations,
    currentOrganizationUser
  }
})
