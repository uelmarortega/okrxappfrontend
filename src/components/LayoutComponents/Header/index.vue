<template>
  <div class="border-b border-solid h-13 position-relatize z-1000 p-2 pl-4 flex">
    <AppLauncher class="mr-2" />
    <img src="@/assets/logo/okrx-logo.svg" class="mr-8 w-[130px]" />

    <div class="ml-auto flex items-center" v-if="auth">
      <div class="px-2">
        <Notification  />
      </div>
      <div class="pr-5">
        <GeneralNotes/>
      </div>
      <div class="profile-setting-info">
        <h6 class="font-bold text-right capitalize text-gray-700">{{ auth.profile?.full_name }}</h6>
        <p class="text-right text-sm font-semibold text-gray-500">{{ auth.profile?.role }}</p>
      </div>
      <UserDropdown class="mx-3" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// relative components
import UserDropdown from './components/UserDropdown.vue'
import AppLauncher from './components/AppLauncher/index.vue'
import Notification from './components/Notification/index.vue'
import GeneralNotes from './components/GeneralNotes/index.vue'

// store
import { authStore } from '@/stores/auth'

const auth = computed(() => authStore().user)
</script>
