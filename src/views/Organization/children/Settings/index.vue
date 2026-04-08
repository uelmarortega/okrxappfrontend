<template>
  <div class="flex h-full" possiblyRenderUnableToAccessPage>
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4">
        <BreadCrumb />
      </div>
      <div class="grow container">
        <div class="bg-white shadow-xl rounded-md h-full flex flex-col dark:bg-black-700">
          <div class="border-b p-4 flex items-center dark:border-b-gray-600">
            <div class="text-lg text-gray-900 mb-0 mr-auto capitalize dark:text-white">Settings</div>
          </div>

          <div class="flex grow">
            <div class="border-r p-4 relative w-[260px] dark:border-r-gray-600">
              <div class="listed-links">
                <RouterLink v-for="(menu, index) in menus" v-admin="menu.admin_access" :key="index"
                  v-slot="{ href, isActive, navigate }" :to="{ name: menu.route }">
                  <a :href="href" @click="navigate" :class="{ 'link-active': isActive }" class="rounded link-item flex dark:text-black-400">
                    <div>{{ menu.label }}</div>
                  </a>
                </RouterLink>
              </div>
            </div>
            <div class="grow relative">
              <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full">
                <router-view class="grow"></router-view>
              </PerfectScrollbar>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// common components
import BreadCrumb from '@/components/atomic-design/atoms/BreadCrumb.vue'

// utils
import usePermission from '@/composables/usePermission'
import { computed, onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'

// stores
import { authStore } from '@/stores/auth'

const router = useRouter()

const isCurrentOrganizationGoTeam = computed(() => authStore().isCurrentOrganizationGoTeam)

const menus = computed(() => [
  { route: 'settings.general', label: 'General', admin_access: true },
  ...(isCurrentOrganizationGoTeam.value ? [{ route: 'settings.other_apps_navigation', label: 'Other Apps Navigation', admin_access: true }] : []),
  { route: 'settings.roles', label: 'Roles and Permissions', admin_access: true },
  { route: 'settings.macro_instructions', label: 'Macro Instructions', admin_access: true },
  { route: 'settings.reels', label: 'Video Reels', admin_access: true },
  { route: 'settings.integration', label: 'Integration', admin_access: false },
  { route: 'settings.frameworks', label: 'Frameworks', admin_access: true },
  // { route: 'settings.ai_usage', label: 'AI Usage', admin_access: true },
  { route: 'settings.department', label: 'Department', admin_access: true },
])

onBeforeMount(() => {
  if (!usePermission().isAdmin()) {
    router.push({ name: 'settings.integration' })
  }
})
</script>
