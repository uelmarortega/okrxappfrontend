<template>
  <div class="border-b border-solid h-13 position-relatize z-10 p-2 pl-4 flex">
    <AppLauncher class="mr-2" />
    <img src="@/assets/logo/okrx-logo.svg" class="mr-8 w-[130px]" />

    <div class="ml-auto">
      <UserDropdown />
    </div>
  </div>
</template>
<script setup lang="ts">
// relative components
import UserDropdown from './components/UserDropdown.vue'
import AppLauncher from './components/AppLauncher'
</script>
