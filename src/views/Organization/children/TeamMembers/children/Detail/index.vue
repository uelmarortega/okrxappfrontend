<template>
  <div class="px-3 overflow-y-hidden">
    <div v-if="loaded">
      <BreadCrumb v-permission="'Team Members.view-all|Team Members.view-own'"
        :breadCrumbs="getEmploymentTabState === 'employment' ? breadCrumbsList : filteredBreadCrumbs"
        class="mt-2 p-3 capitalize" />
      <!-- add admin and user permission here -->
      <div class="bg-white flex h-[calc(100vh-120px)] dark:bg-black-900" v-permission="'Team Members.view-all'"
        possiblyRenderUnableToAccessPage
        :isOwn="usePermission().hasPermission('Team Members.view-own') && user.user_id === authStore().user?.user_id">
        <div
          class="left-panel h-full w-[270px] left-0 top-0 border-r border-gray-200 p-3 dark:bg-black-700 dark:border-r-gray-600">
          <div class="user-summary text-center p-3 mb-4 dark:!bg-black-900" v-if="user">
            <div class="flex">
              <UserAvatar class="mx-auto" :user="user" :size="90" />
            </div>

            <h6 class="text-gray-900 capitalize mb-1 mt-2 font-medium dark:text-white" v-if="profile">
              {{ profile.full_name }}
            </h6>
            <label class="text-center block mb-1 dark:text-black-400">
              {{ positionTitle }}
            </label>

            <div class="status">
              <a class="active" href="#" v-if="currentStatus.status == 'active'">Active</a>
              <a style="color: #ff4e66" class="deactivated" href="#"
                v-else-if="currentStatus.status == 'deactivated'">Deactivated</a>
              <a style="color: #ffa953" class="pending" href="#" v-else>Pending</a>
            </div>

            <div v-if="employmentProfile?.employee_number" class="mt-3 dark:text-white">
              <span class="text-gray-600 dark:text-black-400">Employee No: </span> {{ employmentProfile?.employee_number }}
            </div>
          </div>

          <h5 class="font-normal content-title pb-2 dark:text-white">User Account</h5>
          <div class="flex flex-col">
            <RouterLink v-for="link in links" :key="link.tab_name"
              class="w-full py-2 px-2 text-gray-600 hover:bg-gray-50 hover:text-primary transition-all ease-in-out duration-200 dark:text-black-400 dark:hover:bg-black-700 dark:hover:text-white"
              :class="{
                'text-primary bg-gray-50 rounded-md p-2 dark:!text-white dark:!bg-black-800': getIsTabActive(link)
              }" :to="{ name: link.router_name }">
              {{ link.tab_name }}</RouterLink>
          </div>
        </div>

        <!-- add conditional load here - check from old hba for structure -->
        <div class="main-content grow w-full pb-2 dark:bg-black-700">
          <div class="h-full relative flex w-full">
            <div class="grow relative w-full">
              <PerfectScrollbar class="absolute h-[calc(100vh-120px)] w-full">
                <router-view :current_member="user" />
              </PerfectScrollbar>
            </div>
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
import usePermission from '@/composables/usePermission'
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//route
const route = useRoute()

//data
const links = ref([
  { tab_name: 'Profile', router_name: 'member.profile', when_active: 'profile' },
  { tab_name: 'OKRx Scoreboards', router_name: 'member.scoreboard', when_active: 'scoreboard' },
  { tab_name: 'Employment', router_name: 'member.employment', when_active: 'employment' },
  { tab_name: 'Preferences', router_name: 'member.preferences', when_active: 'preferences' }

])

const loaded = ref(false)

const profile = computed(() => {
  const entry = profileStore().entries.find(
    (user: any) => user.user_id == route.params.member_id.toString()
  )
  return entry ? entry : user.value.profile
})

const user: any = computed(() =>
  userStore().entries.find((i: any) => i.user_id == route.params.member_id)
)

const employmentProfile = computed(() => employmentProfileStore().entries.find(i => i.user_id == user.value?.user_id))

const currentOrganizationUser = computed(() => {
  if (user.value.organizations) {
    return user.value.organizations.find(
      (i: any) => i.organization_id == user.value.current_organization_user?.organization_id
    )
  } else {
    return user.value.current_organization_user
  }
})

const currentStatus = computed(() => {
  if (user.value.organizations) {
    return currentOrganizationUser.value?.pivot;
  } else {
    return user;
  }
})

const positionTitle = computed(() => {
  return profile.value.role || profile.value?.title
})

const getActiveTab: any = computed(() => {
  let _activeTab: any = route.fullPath.split('/').pop()
  let _replace = _activeTab.replace(/_/g, ' ')
  return _replace
})

const getEmploymentTabState: any = computed(() => {
  return route.fullPath.split('/').slice(-2)[0]
})

const breadCrumbsList = computed(() => {
  let _list =
    getEmploymentTabState.value !== 'employment'
      ? [{ label: profile.value?.full_name }, { label: getActiveTab.value }]
      : [
        { label: profile.value?.full_name },
        { label: 'Employment' },
        { label: getActiveTab.value }
      ]
  return _list
})

const filteredBreadCrumbs: any = computed(() => {
  return breadCrumbsList.value.filter((item) => item.label !== 'Employment')
})

//meth0d
const fetch = () => {
  userStore()
    .find(route.params.member_id.toString(), {
      eager_loads: [
        'profile',
        'currentOrganizationUser',
        'employmentRequirement',
        'organizations',
        'employmentProfile.resultsCoach.profile',
        'employmentProfile.client',
        'employmentOffboarding',
        'birdProfile',
        'loveLanguage',
        'personalMissionStatement',
        'userPersonalGoals',
        'employmentLeaves'
      ]
    })
    .then(() => {
      loaded.value = true
    })
}
function getIsTabActive(link: any) {
  // @ts-ignore
  return route.name.includes(link.when_active)
}

onMounted(async () => {
  fetch()
  userStore().listen(Number(route.params.member_id))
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
      background: linear-gradient(90deg,
          rgba(52, 209, 136, 0.15) 100%,
          rgba(52, 209, 136, 0.15) 100%);
      padding: 2px 15px;
      border: 1px solid #34d188;
      font-size: 11px;
      text-transform: uppercase;
      font-weight: 500;
    }

    .deactivated {
      color: #ff4e66;
      background: linear-gradient(90deg,
          rgba(255, 78, 102, 0.15) 100%,
          rgba(255, 78, 102, 0.15) 100%);
      padding: 2px 15px;
      border: 1px solid #ff4e66;
      font-size: 11px;
      text-transform: uppercase;
      font-weight: 500;
    }

    .pending {
      color: #ffa953;
      background-color: #ffa95333;
      padding: 2px 15px;
      border: 1px solid #ffa953;
      font-size: 11px;
      text-transform: uppercase;
      font-weight: 500;

    }

  }
}
</style>