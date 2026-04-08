<template>
  <div>
    <Dropdown dontCloseOnContentClick align="left" width="[300px]">
      <template #trigger>
        <button class="p-2">
          <Fa :icon="['fas', 'fa-grid']" class="dark:text-black-400 dark:hover:text-white" />
        </button>
      </template>

      <template #content>
        <div class="w-[300px]">
          <div class="font-medium p-3 dark:text-black-400">Current Desk</div>

          <!-- current organization -->
          <div class="p-3" v-if="currentOrganization">
            <OrganizationItem :organization="currentOrganization" :user="authStore().user" />
          </div>
          <PerfectScrollbar class="border-t max-h-[400px] dark:border-t-gray-600">
            <div v-if="otherOrganizations.length > 0 && authStore().user">
              <div class="font-medium px-3 pt-3 dark:text-black-400">Switch To</div>
              <button @click="
                selectOrganization({ user_id: authStore().user?.user_id || 0 }, organization)
                " class="block w-full hover:bg-gray-100 px-3 py-2 dark:hover:bg-black-600"
                v-for="organization in otherOrganizations" :key="organization.organization_id">
                <OrganizationItem :organization="organization" :user="authStore().user" />
              </button>
            </div>
            <div v-for="account in otherAuthenticatedAccounts" :key="account.user_id">
              <div class="font-medium px-3 pt-3 dark:text-black-400">
                Access <span class="text-primary dark:text-white">{{ account.email }}</span>
              </div>
              <button @click="selectOrganization(account, organization)"
                class="block w-full hover:bg-gray-100 px-3 py-2 dark:hover:bg-black-600"
                v-for="organization in account.organizations" :key="organization.organization_id">
                <OrganizationItem :organization="organization" :user="account" />
              </button>
            </div>
          </PerfectScrollbar>
          <div v-if="otherApps.length > 0" class="border-t dark:border-t-gray-600">
            <div class="font-medium px-3 pt-3 dark:text-black-400">Other Apps</div>
            <a :href="app.url" target="_blank"
              class="group block w-full hover:bg-gray-100 px-3 py-2 dark:hover:bg-black-600" v-for="app in otherApps"
              :key="app.id">
              <OtherAppItem :app="app" />
            </a>
          </div>
          <div class="border-t dark:border-t-gray-600">
            <!-- @vue-ignore -->
            <button @click="signInAnotherAccount"
              class="text-left block w-full hover:bg-gray-100 px-3 py-2 dark:text-white dark:hover:bg-black-700">
              Sign in another account
            </button>
          </div>
        </div>
      </template>
    </Dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted } from 'vue'
import Cookies from 'js-cookie'
import { useRouter } from 'vue-router'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// stores
import { authStore } from '@/stores/auth'
import { otherAppNavigationStore } from '@/stores/other_app_navigation'

// relative components
import OrganizationItem from './components/OrganizationItem.vue'
import OtherAppItem from './components/OtherAppItem.vue'

const router = useRouter()

const currentOrganization = computed(() => authStore().currentOrganization)
const otherOrganizations = computed(() =>
  (authStore().user?.organizations || []).filter((organization) => {
    return organization.organization_id !== currentOrganization.value.organization_id
  })
)

const otherAuthenticatedAccounts = computed(() => {
  return authStore().authenticatedAccounts.filter((account) => {
    return account.user_id !== authStore().user?.user_id
  })
})

const otherApps = computed(() => otherAppNavigationStore().entries)

onMounted(() => {
  otherAppNavigationStore().fetchAll()
})

function selectOrganization(user: { user_id: number }, organization: { uuid: any }) {
  window.location.href =
    router.resolve({
      name: 'dashboard',
      params: { uuid: organization.uuid }
    }).href +
    '?switch_user_id=' +
    user.user_id
}

function signInAnotherAccount() {
  Cookies.set('isSwitchingOrganization', 'true')
  router.push({ name: 'login', query: { force: true } } as any)
}
</script>
