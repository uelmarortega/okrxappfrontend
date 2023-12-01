<template>
  <div class="flex h-full" v-admin possiblyRenderUnableToAccessPage>
    <div class="p-4 h-full flex-grow flex flex-col">
      <div class="mb-4">
        <BreadCrumb />
      </div>
      <div class="grow p-3 container" id="1_1_meeting_form">
        <div class="bg-white shadow-xl rounded-md h-full flex flex-col">
          <div class="border-b p-4 flex items-center">
            <div class="text-lg text-gray-900 mb-0 mr-auto capitalize">Settings</div>
          </div>

          <div class="grow flex min-h-[600px]">
            <div class="border-r p-4 relative w-[260px]">
              <div class="listed-links">
                <RouterLink
                  v-for="(menu, index) in menus"
                  :key="index"
                  v-slot="{ href, isActive, navigate }"
                  :to="{ name: menu.route }"
                >
                  <a
                    :href="href"
                    @click="navigate"
                    :class="{ 'link-active': isActive }"
                    class="rounded link-item flex"
                  >
                    <div>{{ menu.label }}</div>
                  </a>
                </RouterLink>
              </div>
            </div>
            <div class="grow relative">
              <PerfectScrollbar class="!absolute w-full h-full">
                <router-view></router-view>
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

const menus = [
  // { route: 'settings.general', label: 'General' },
  { route: 'settings.roles', label: 'Roles and Permissions' },
  { route: 'settings.macro_instructions', label: 'Macro Instructions' },
  { route: 'settings.reels', label: 'Video Reels' },
]
</script>
