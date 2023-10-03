<template>
  <div class="p-3 overflow-y-hidden" v-if="loaded">
    <!-- add admin and user permission here -->
    <div class="bg-white flex h-screen"
    v-permission="'Team Members.view-all|Team Members.view-own'">
      <div class="left-panel h-full w-[240px] left-0 top-0 border-r border-gray-200 p-3">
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
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// store
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'
import { profileStore } from '@/stores/profile'
//store
const auth = computed(() => authStore().user)
const profile = profileStore()
const route = useRoute()
//state
const loaded = ref(false)
const links = ref([{tab_name: 'Profile', router_name:'team-member.profile', when_active:'profile'},
              {tab_name: 'Preference', router_name:'team-member.preferences', when_active:'preference'}])

//computed
const getSelectedUser: any = computed(() =>
  route.params.member_id == auth.value.user_id ? 
    userStore().entries.find((i: any) => i.user_id == route.params.member_id) : 
    profile.entries.find((i: any) => i.user_id == route.params.member_id)
)

const getActiveTab: any = computed(() => {
  let _activeTab = route.fullPath.split("/").pop()
  let _replace = _activeTab.replace(/_/g, ' ')
  return _replace;
})

  //meth0d
  const fetch = () => {
    profile.find(route.params.member_id.toString(),
    {eager_loads:['profile','currentOrganizationUser']})
    .then(() => {
      loaded.value = true
    })
}
  onMounted(async () => {
    
    await fetch()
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
  .member-avatar {
    width: 90px;
    height: 90px;
    background-color: #f3f4f7;
    text-align: center;
    border: 1px solid #e8e9ee;
    border-radius: 50%;
    position: relative;
    overflow: hidden;
    margin: auto;
  }
}
</style>