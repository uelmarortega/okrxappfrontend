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
          No Product Access
        </h2>
        <p class="mt-4 text-lg text-gray-500 dark:text-gray-400">
          You do not have access to this product within the organization <strong>{{ organizationName }}</strong>. Please contact your organization administrator to request access.
        </p>
      </div>
      <div class="mt-6 text-center">
        <a class="text-sm text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition-colors" @click="switchOrganization">
          <Fa :icon="['fal', 'fa-chevron-left']" class="inline-block dark:text-gray-400 mr-2" />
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
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

// stores
import { authStore } from '@/stores/auth';

// common components
import Cookies from 'js-cookie';

defineOptions({
  layout: 'basic'
})

const route = useRoute()
const router = useRouter()

// computed
const organizationName = computed(() => authStore().organizations.find((i: any) => i.uuid == route.params.uuid)?.name)

function switchOrganization() {
  Cookies.set('isSwitchingOrganization', 'true')
  router.push({
    name: 'organization_selection'
  })
}
</script>
