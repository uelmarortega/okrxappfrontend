<template>
  <div v-if="isRedirecting" class="absolute-center dark:bg-black-900 dark:text-white">
    Redirecting...
  </div>
  <PerfectScrollbar v-else class="organization_selection bg-gray-50 flex flex-col h-full place-items-center dark:bg-black-900">
    <div class="self-start text-center w-full flex justify-center place-items-center grow my-5">
      <img src="@/assets/logo/multiplai-okrx-dark-logo.svg" class="w-[300px]" v-if="isDark" />
      <img src="@/assets/logo/multiplai-okrx-logo.svg" class="w-[300px]" v-else />
    </div>
    <div class="rounded mb-3 w-[400px] flex grow flex-col place-items-center">
      <div class="w-full">
        <div class="mb-3 container px-3 text-gray-900 dark:text-white">Choose Organization</div>
        <div class="growrelative">
          <div class="container p-1 px-3">
            <Account class="mb-3" :user="auth" />

            <Account v-for="account in otherAuthenticatedAccounts" :key="account.user_id" class="mb-3" :user="account" />
          </div>
        </div>
      </div>
    </div>
  </PerfectScrollbar>
</template>
<script>
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import Cookies from 'js-cookie'
import { useRouter } from 'vue-router'

//store
import { useThemeStore } from '@/stores/theme/theme';


export default {
  layout: 'basic',
  middleware: 'auth'
}
</script>
<script setup>
// npm dependencies
import { computed, onMounted, ref } from 'vue'

// store
import { authStore } from '@/stores/auth'

// relative components
import Account from './components/Account'

const router = useRouter()

// refs
const isRedirecting = ref(false)

// computed
const auth = computed(() => {
  return authStore().user
})

const isDark = computed(() => useThemeStore().theme === "dark");

const otherAuthenticatedAccounts = computed(() => {
  return authStore().authenticatedAccounts.filter((account) => {
    return account.user_id !== auth.value.user_id
  })
})

onMounted(() => {
  if (!Cookies.get('isSwitchingOrganization') && Cookies.get('intended_url')) {
    isRedirecting.value = true
    var url = Cookies.get('intended_url')
    Cookies.remove('intended_url')
    window.location.href = url
  } else if (!Cookies.get('isSwitchingOrganization') && Cookies.get('current_organization_uuid')) {
    isRedirecting.value = true
    router.push({
      name: 'dashboard',
      params: { uuid: Cookies.get('current_organization_uuid') } 
    })
  }
})
</script>
