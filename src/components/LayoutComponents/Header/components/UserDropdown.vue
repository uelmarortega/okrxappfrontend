<template>
  <Dropdown align="right" width="[350px]" style="z-index: 25">
    <template #trigger>
      <span class="inline-flex rounded-md">
        <button type="button"
          class="inline-flex items-center border border-transparent text-sm leading-4 font-medium rounded-full text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150">
          <!-- @vue-ignore -->
          <UserAvatar :user="auth" :size="32" isShowOnlineIndicator />
        </button>
      </span>
    </template>

    <template #content>
      <div v-if="auth" class="border-b text-center p-3 mt-3 dark:border-b-gray-600">
        <div class="m-auto w-[50px]">
          <!-- @vue-ignore -->
          <UserAvatar :user="auth" :size="50" isShowOnlineIndicator />
        </div>
        <h6 class="font-bold mt-2 capitalize text-gray-700 dark:text-white">{{ auth.profile?.full_name }}</h6>
        <p class="text-center text-sm font-bold dark:text-black-400">{{ auth.profile?.role }}</p>
        <div class="email-break inline-block text-primary" style="word-break: break-word">
          <a :href="'mailto:' + auth.email"><span class="text-indigo-600 font-medium dark:text-white">{{ auth.email }}</span></a>
        </div>
      </div>

      <div class="border-b p-3 dark:border-b-gray-600">
        <button
          class="flex items-center w-full px-4 py-2 text-left text-[14px] leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:text-black-400 dark:hover:bg-black-600 dark:hover:text-white"
          @click="switchOrganization()">
          <svg class="w-4 h-4 text-gray-700 dark:text-white mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 20 18">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m1 14 3-3m-3 3 3 3m-3-3h16v-3m2-7-3 3m3-3-3-3m3 3H3v3" />
          </svg>
          Switch Organization
        </button>
        <router-link v-if="authStore().isCurrentOrganizationGoTeam" :to="{ name: 'member.profile', params: { member_id: auth?.user_id } }"
          class="flex items-center w-full px-4 py-2 text-left text-[14px] leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:text-black-400 dark:hover:bg-black-600 dark:hover:text-white"
          @click="profile()">
          <svg class="w-4 h-3 text-gray-700 dark:text-white mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 14 18">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z" />
          </svg>
          Manage Profile
        </router-link>
        <a v-else :href="`${multiplaiUrl}/d/account/profile`" class="flex items-center w-full px-4 py-2 text-left text-[14px] leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out dark:text-black-400 dark:hover:bg-black-600 dark:hover:text-white"
          @click="profile()">
          <svg class="w-4 h-3 text-gray-700 dark:text-white mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 14 18">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z" />
          </svg>
          Manage Profile
        </a>

        <!-- <button
          class="flex items-center w-full px-4 py-2 text-left text-[14px] leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out"
          @click="changePassword()">
          <svg class="w-4 h-4 text-gray-600 dark:text-white mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 21 21">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M7.418 17.861 1 20l2.139-6.418m4.279 4.279 10.7-10.7a3.027 3.027 0 0 0-2.14-5.165c-.802 0-1.571.319-2.139.886l-10.7 10.7m4.279 4.279-4.279-4.279m2.139 2.14 7.844-7.844m-1.426-2.853 4.279 4.279" />
          </svg>
          Change Password
        </button> -->
      </div>

      <div class="mx-auto text-center p-3">
        <button @click="logout()"
          class="w-50 border rounded-md border-rose-500 p-2 text-center text-[14px] leading-5 text-rose-500 hover:bg-red-500 hover:text-white focus:outline-none focus:bg-red-500 transition duration-150 ease-in-out">
          Log Out
        </button>
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import Cookies from 'js-cookie'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// store
import { authStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = computed(() => authStore().user)
const multiplaiUrl = computed(() => import.meta.env.VITE_MULTIPLAI_URL)

const router = useRouter()

function logout() {
  authStore()
    .logout()
    .then(() => {
      router.push({ name: 'login', query: { force: 'true' } })
    })
}

function profile() {
  router.push({
    name: 'member.profile',
    params: { member_id: auth.value?.user_id }
  })
}

// function changePassword() { 
//   router.push({
//     name: 'member.preferences',
//     params: { member_id: auth.value?.user_id }
//   })
// }

function switchOrganization() {
  Cookies.set('isSwitchingOrganization', 'true')
  router.push({
    name: 'organization_selection'
  })
}
</script>
