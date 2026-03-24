<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 dark:bg-gray-900">
    <div class="max-w-md w-full space-y-8 text-center bg-white p-10 rounded-xl shadow-lg dark:bg-gray-800 border dark:border-gray-700">
      <div>
        <div class="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100 dark:bg-red-900/30 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-red-600 dark:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 class="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white">
          No Active Subscription
        </h2>
        <p class="mt-4 text-lg text-gray-500 dark:text-gray-400">
          The organization <strong>{{ organizationName }}</strong> does not have an active subscription. Please complete the subscription process to unlock access.
        </p>
      </div>
      <div v-if="usePermission().isAdmin()" class="mt-6">
        <Button
          variant="primary"
          size="lg"
          class="w-full justify-center shadow-md"
          @click="redirectToSignup"
        >
          Complete Subscription
        </Button>
      </div>
      <div class="mt-6 text-center">
        <a class="text-sm text-gray-500 dark:text-gray-400 cursor-pointer" @click="switchOrganization">
          <Fa :icon="['fal', 'fa-chevron-left']" class="d-block dark:text-black-400 mr-2" />
          Switch Organization
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  middleware: ['check-organization']
}
</script>

<script setup lang="ts">
// npm dependencies
import { onMounted, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

// types
import type { Subscription } from '@/types/Subscription/Subscription';

// stores
import { authStore } from '@/stores/auth';
import { subscriptionStore } from '@/stores/organization/subscription';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';
import Cookies from 'js-cookie';
import usePermission from '@/composables/usePermission';

defineOptions({
  layout: 'basic'
})

const route = useRoute()
const router = useRouter()
const subscription = ref<Subscription | null>(null)

// computed
const organizationName = computed(() => authStore().organizations.find((i: any) => i.uuid == route.params.uuid)?.name)

function redirectToSignup() {
  window.location.href = `${import.meta.env.VITE_MULTIPLAI_URL}/d/product-subscription/${import.meta.env.VITE_PRODUCT_SKU || 'MULT-PLN-OKRX'}`
}

function fetchSubscription() {
  const organization = authStore().organizations.find((i: any) => i.uuid == route.params.uuid)

  if (organization) {
    subscriptionStore().fetch(organization)
    .then((data: any) => {
      subscription.value = data

      if (subscriptionStore().hasActiveSubscription) {
        window.location.href = '/'
      }
    })
  }
}

function switchOrganization() {
  Cookies.set('isSwitchingOrganization', 'true')
  router.push({
    name: 'organization_selection'
  })
}

onMounted(() => {
  fetchSubscription()
})
</script>
