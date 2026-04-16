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
              :key="app.name" v-tippy="{ content: app.description, placement: 'right' }">
              <div class="flex items-center">
                <img :src="app.icon"
                  class="me-3 w-[42px] h-[42px] rounded-lg border bg-white p-2 dark:bg-black-700 dark:border-gray-600" />
                <div class="flex-1 overflow-hidden">
                  <div
                    class="font-medium text-ellipsis whitespace-nowrap overflow-hidden text-left dark:text-black-400 dark:group-hover:text-white">
                    {{ app.name }}
                  </div>
                  <div
                    class="text-xs text-gray-500 text-ellipsis whitespace-nowrap overflow-hidden text-left dark:text-black-500">
                    {{ app.description }}
                  </div>
                </div>
              </div>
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
import { computed } from 'vue'
import Cookies from 'js-cookie'
import { useRouter } from 'vue-router'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// stores
import { authStore } from '@/stores/auth'

// relative components
import OrganizationItem from './components/OrganizationItem.vue'

// assets
import aiAgentsIcon from '@/assets/other_apps/multiplai_AI_Agents_logomark.svg'
import commandRoomIcon from '@/assets/other_apps/multiplai_CommandRoom.svg'
import sourceWikiIcon from '@/assets/other_apps/multiplai_SourceWiki_logomark.svg'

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

const otherApps = [
  {
    name: 'AI Agents',
    description: 'Effortlessly build and deploy your AI agents and crew to automate tasks you do at work.',
    url: 'https://app.rea.pro/',
    icon: aiAgentsIcon,
  },
  {
    name: 'AI CommandRoom',
    description: 'Plan, build, and evaluate AI agents and automation.',
    url: 'https://app.commandroom.ai/',
    icon: commandRoomIcon,
  },
  {
    name: 'SourceWiki',
    description: 'Document your organization\'s knowledge with a single source of truth.',
    url: 'https://app.thesource.wiki/',
    icon: sourceWikiIcon,
  },
]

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
