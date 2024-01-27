<template>
  <PerfectScrollbar class="organization_selection bg-gray-50 flex flex-col h-full place-items-center">
    <div class="self-start text-center w-full flex justify-center place-items-center grow">
      <img src="@/assets/logo/okrx-logo.svg" />
    </div>
    <div class="rounded mb-3 w-[400px] flex grow flex-col place-items-center">
      <div class="w-full">
        <div class="mb-3 container px-3 text-gray-900">Choose Organization</div>
        <div class="growrelative">
          <!-- <CustomScrollbar autoBorderTop noPadding class="absolute h-full w-full"> -->
          <div class="container p-1 px-3">
            <Account class="mb-3" :user="auth" />

            <Account v-for="account in otherAuthenticatedAccounts" :key="account.user_id" class="mb-3" :user="account" />
          </div>

          <!-- </CustomScrollbar> -->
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

export default {
  layout: 'basic',
  middleware: 'auth'
}
</script>
<script setup>
// npm dependencies
import { computed, onMounted } from 'vue'

// store
import { authStore } from '@/stores/auth'

// common components
// import CustomScrollbar from '@/components/atomic-design/molecules/CustomScrollbar'

// relative components
import Account from './components/Account'

const router = useRouter()

const auth = computed(() => {
  return authStore().user
})

const otherAuthenticatedAccounts = computed(() => {
  return authStore().authenticatedAccounts.filter((account) => {
    return account.user_id !== auth.value.user_id
  })
})

onMounted(() => {
  console.log(Cookies.get('current_organization_uuid'))
  console.log(Cookies.get('intended_url'))
  if (Cookies.get('intended_url')) {
    var url = Cookies.get('intended_url')
    Cookies.remove('intended_url')
    window.location.href = url
  } else if (Cookies.get('current_organization_uuid')) {
    router.push({
      name: 'dashboard',
      params: { uuid: Cookies.get('current_organization_uuid') }
    })
  }
})
</script>
