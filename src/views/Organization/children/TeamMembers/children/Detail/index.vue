<template>
  <div class="p-3">
    <BreadCrumbs
      :items="getEmploymentTabState === 'employment' ? breadCrumbsList : filteredBreadCrumbs"
      class="m-0 pb-2 capitalize"
    />
    <!-- add admin and user permission here -->
    <div class="bg-white flex h-screen">
      <div class="left-panel h-full w-[240px] left-0 top-0 border-r border-gray-200 p-3">
        <div class="user-summary text-center p-3 mb-4" v-if="getSelectedUser">
          <UserAvatar :value="getSelectedUser" size="90" class="member-avatar" />

          <h6 class="text-gray-900 capitalize mb-1 font-medium">
            {{ getSelectedUser.profile.full_name }}
          </h6>
          <label class="text-center block mb-0">
            {{ positionTitle }}
          </label>

          <!-- add status relationship here from current organization -->
          <!-- <div class="status">
            <a
              class="active"
              href="#"
              v-if="
                getSelectedUser.current_organization_user.status == 'active'
              "
              >Active</a
            >
            <a style="color: #ff4e66" class="deactivated" href="#" v-else
              >Deactivated</a
            >
          </div> -->
        </div>

        <h5 class="font-normal content-title pb-2">User Account</h5>
        <div class="member-profile-navs">
          <RouterLink class="nav-item" :to="{ name: 'member.profile' }"> Profile </RouterLink>
          <RouterLink class="nav-item" :to="{ name: 'member.scoreboards' }">
            OKRx Scoreboards
          </RouterLink>
          <RouterLink class="nav-item" :to="{ name: 'member.employment' }"> Employment </RouterLink>
          <RouterLink class="nav-item" :to="{ name: 'member.notifications' }">
            Notifications
          </RouterLink>
          <RouterLink class="nav-item" :to="{ name: 'member.preferences' }">
            Preferences
          </RouterLink>
          <RouterLink class="nav-item" :to="{ name: 'member.integrations' }">
            Integrations
          </RouterLink>
        </div>
      </div>


      <!-- add conditional load here - check from old hba for structure -->
      <div
        class="main-content flex-grow-1"
        :class="currentRoute == 'member.scoreboards' ? 'pt-0 pr-0' : 'p-3'"
      >
        <div class="h-full relative flex flex-col">
          <div class="flex-grow-1 relative">
            <PerfectScrollbar class="absolute h-full w-full">
              <router-view :getSelectedUser="getSelectedUser" />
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
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// store
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import BreadCrumbs from '@/components/atomic-design/atoms/BreadCrumbs.vue'

//store
const auth = computed(() => authStore().user)

const route = useRoute()
const router = useRouter()

//state
const loaded = ref(false)

//computed
const getSelectedUser: any = computed(() =>
  userStore().entries.find((i: any) => i.user_id == route.params.member_id)
)

const positionTitle = computed(() => {
  return getSelectedUser.value.profile?.role || getSelectedUser.value?.title
})

const currentRoute: any = computed(() => {
  return route.name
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
      text: 'Team Members',
      active: true
    },
    {
      text: auth.value.profile.full_name,
      active: true
    },
    {
      text: 'Employment',
      active: true
    },
    {
      text: getActiveTab.value
    },
  ]

  return _list
})

const filteredBreadCrumbs: any = computed(() => {
  return breadCrumbsList.value.filter((item) => item.text !== 'Employment')
})
</script>

<style lang="scss" scoped>
.left-panel {
  .content-title {
    font-size: 18px;
  }

  .member-profile-navs {
    display: flex;
    flex-direction: column;
    .nav-item {
      width: 100%;
      padding: 0.75rem 0.5rem;
      color: var(--gray-600);
      &:hover {
        background-color: var(--gray-50);
        border-radius: 4px;
        color: var(--primary);
      }
      &.router-link-active {
        color: var(--primary);
        background-color: var(--gray-50);
        border-radius: 4px;
      }
    }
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
