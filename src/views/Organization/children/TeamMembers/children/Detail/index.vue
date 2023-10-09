<template>
    <div class="px-3 overflow-y-hidden" v-if="loaded">
      <BreadCrumb
        v-permission="'Team Members.view-all|Team Members.view-own'"
        :breadCrumbs="getEmploymentTabState === 'employment' ? breadCrumbsList : filteredBreadCrumbs"
        class="mt-2 p-3 capitalize"
      />
      <!-- add admin and user permission here -->
      <div class="bg-white flex h-screen"
      v-permission="'Team Members.view-all|Team Members.view-own'">
        <div class="left-panel h-full w-[270px] left-0 top-0 border-r border-gray-200 p-3">
          <div class="user-summary text-center p-3 mb-4" v-if="getSelectedUser">
            <UserAvatar :user="getSelectedUser" :size="90" class="w-20 h-20 bg-gray-100 text-center border border-gray-300 rounded-full relative overflow-hidden mx-auto" />
  
            <h6 class="text-gray-900 capitalize mb-1 mt-2 font-medium">
              {{ getSelectedUser.profile.full_name }}
            </h6>
            <label class="text-center block mb-1">
              {{ positionTitle }}
            </label>
  
            <div class="status">
              <a
                class="active"
                href="#"
                v-if="currentOrganizationUser &&
                  currentOrganizationUser?.status == 'active'
                "
                >Active</a
              >
              <a style="color: #ff4e66" class="deactivated" href="#" v-else
                >Deactivated</a
              >
            </div>
          </div>
  
          <h5 class="font-normal content-title pb-2">User Account</h5>
          <div class="flex flex-col">
              <RouterLink v-for="link in links" :key="link" class="w-full py-3 px-2 text-gray-600 hover:bg-gray-50 hover:text-primary transition-all ease-in-out duration-200" 
              :class="{ 'text-primary bg-gray-50 rounded-md p-2': getActiveTab == link.when_active}"
              :to="{ name: link.router_name }"> {{ link.tab_name }}</RouterLink>
          </div>
        </div>
  
  
        <!-- add conditional load here - check from old hba for structure -->
        <div
          class="main-content flex-grow-1 w-full"
        >
          <div class="h-full relative flex w-full">
            <div class="flex-grow-1 relative w-full">
              <PerfectScrollbar class="absolute h-full w-full">
                <router-view :current_member="getSelectedUser"/>
              </PerfectScrollbar>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  // npm dependencies
  import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
  import { computed, onMounted, ref } from 'vue'
  import { useRoute } from 'vue-router'
  
  // store
  import { userStore } from '@/stores/user'
  import { authStore } from '@/stores/auth'
  import { profileStore } from '@/stores/profile'
  
  // common components
  import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
  import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'
  
  //route
  const route = useRoute()
  
  //data
  const links = ref([{tab_name: 'Profile', router_name:'member.profile', when_active:'profile'},
                      {tab_name: 'Employment', router_name:'member.employment',when_active:'employment'},
                      {tab_name: 'Preferences', router_name:'member.preferences', when_active:'preferences'},
                  ])
                  
 const loaded = ref(false)
  
  //computed
  const auth = computed(() => authStore().user)

  profileStore().get({params:
  {eager_loads:['profile','currentOrganizationUser','positions','huddles',''],
    eager_load_counts: ['huddles', 'activeAssignedTasks'],
    nested_with_counts:['huddles.completedSession']
  }}).then(data => {
    console.log(data)
  })

  const profile = computed(() => {
      return profileStore().entries.find((user: any) => user.user_id == route.params.member_id.toString())   
  })

  const getSelectedUser: any = computed(() =>
    route.params.member_id == auth.value.user_id ? 
      userStore().entries.find((i: any) => i.user_id == route.params.member_id) : 
      profile.value
  )

  const currentOrganizationUser = computed(() => {
    if(getSelectedUser.value.organizations){
        return getSelectedUser.value.organizations.find((i: any) => i.uuid == authStore().current_organization_uuid)
        
    }else{
        return getSelectedUser.value.current_organization_user
    }

})

  const positionTitle = computed(() => {
    return getSelectedUser.value.profile?.role || getSelectedUser.value?.title
  })

  
  const getActiveTab: any = computed(() => {
    let _activeTab = route.fullPath.split("/").pop()
    let _replace = _activeTab.replace(/_/g, ' ')
    return _replace;
  })
  
  const getEmploymentTabState: any = computed(() => {
    return route.fullPath.split('/').slice(-2)[0]
  })
  
  const breadCrumbsList = computed(() => {
    let _list = [
      {
        label: route.params.member_id == auth.value.user_id? auth.value.profile.full_name : profile.value?.profile.full_name ,
      },
      {
        label: getActiveTab.value
      },
    ]
  
    return _list
  })
  
  const filteredBreadCrumbs: any = computed(() => {
    return breadCrumbsList.value.filter((item) => item.label !== 'Employment')
  })

  //meth0d
  const fetch = () => {
    profileStore().find(route.params.member_id.toString(),
    {eager_loads:['profile','currentOrganizationUser']})
    .then(() => {
      loaded.value = true
    })
}

  onMounted(async () => {
    fetch()
  })
  
  </script>
  
  <style lang="scss" scoped>
  .left-panel {
    .content-title {
      font-size: 18px;
    }
  }
  
  .user-summary {
    background: #f9fafc;
    border-radius: 5px;
  
    .status {
      .active {
        color: #34d188;
        background: linear-gradient(
          90deg,
          rgba(52, 209, 136, 0.15) 100%,
          rgba(52, 209, 136, 0.15) 100%
        );
        padding: 2px 15px;
        border: 1px solid #34d188;
        font-size: 11px;
        text-transform: uppercase;
        font-weight: 500;
      }
      .deactivated {
        color: #ff4e66;
        background: linear-gradient(
          90deg,
          rgba(255, 78, 102, 0.15) 100%,
          rgba(255, 78, 102, 0.15) 100%
        );
        padding: 2px 15px;
        border: 1px solid #ff4e66;
        font-size: 11px;
        text-transform: uppercase;
        font-weight: 500;
      }
    }
  }
  </style>
  
