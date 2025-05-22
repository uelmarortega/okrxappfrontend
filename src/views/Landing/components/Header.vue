<template>
  <header class="w-full">
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 rounded-b-2xl bg-white dark:bg-black-800 shadow-md">
      <!-- Logo -->
      <div class="flex items-center">
        <img src="@/assets/logo/multiplai-okrx-dark-logo.svg" class="h-[28px]" v-if="isDark" />
        <img src="@/assets/logo/multiplai-okrx-logo.svg" class="h-[28px]" v-else />
      </div>

      <!-- Nav Links - Hidden on Mobile -->
      <div class="hidden lg:flex items-center space-x-8">
        <a href="#platform" class="text-gray-800 hover:text-[#0b0912] font-medium dark:text-white">Platform</a>
        <a href="#pricing" class="text-gray-800 hover:text-[#4F23E2] font-medium dark:text-white">Pricing</a>
        <a href="#contact" class="text-gray-800 hover:text-[#4F23E2] font-medium dark:text-white">Contact Us</a>
      </div>

      <!-- Right Side Menu -->
      <div class="flex items-center">
        <!-- Mobile Menu Button - Visible only on Mobile -->
        <button type="button" 
          class="block lg:hidden text-gray-800 hover:text-[#4F23E2] transition mr-3 dark:text-white" 
          data-drawer-target="drawer-navigation" 
          data-drawer-show="drawer-navigation" 
          aria-controls="drawer-navigation">
          <Fa :icon="['fas', 'bars']" class="text-2xl" />
        </button>

        <!-- Auth Buttons - Hidden on Mobile -->
        <div class="hidden lg:flex items-center space-x-4 mr-4">
          <router-link to="/" class="border dark:border-gray-600 dark:text-gray-600 dark:hover:text-white dark:hover:border-[#4F23E2] border-[#4F23E2] text-[#4F23E2] px-6 py-2 rounded-full font-semibold hover:bg-[#4F23E2] hover:text-white transition h-[40px]">Sign In</router-link>
          <router-link to="/signup" class="bg-[#4F23E2] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#3a1bb3] transition flex items-center space-x-2 h-[40px]">
            <span>Sign Up</span>
            <fa :icon="['fal', 'arrow-right']" />
          </router-link>
        </div>

        <!-- Theme Toggle -->
        <button @click="toggleTheme"
          class="relative w-12 h-8 pb-[0.3rem] flex items-center bg-gray-300 dark:bg-black-700 rounded-full p-1 transition duration-300"
          v-tippy="`Switch to ${themeMode}`">
          <!-- Toggle Ball -->
          <div class="absolute w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300"
            :class="{ 'translate-x-5': isDark }">
          </div>

          <!-- Sun Icon -->
          <fa :icon="['fal', 'sun-bright']" class="text-gray-700 absolute left-2 text-sm transition-opacity"
            :class="{ 'text-white': isDark }" />

          <!-- Moon Icon -->
          <fa :icon="['fal', 'moon']" class="dark:text absolute right-2 text-sm transition-opacity"
            :class="{ 'text-gray-900': !isDark }" />
        </button>
      </div>
    </nav>

    <!-- Drawer component -->
    <div id="drawer-navigation" class="shadow-lg fixed top-0 left-0 z-40 h-screen p-4 overflow-y-auto transition-transform -translate-x-full bg-white w-[78%] md:w-[50%] dark:bg-black-800" tabindex="-1" aria-labelledby="drawer-navigation-label">

      <div class="flex items-center">
        <img src="@/assets/logo/multiplai-okrx-dark-logo.svg" class="h-[28px]" v-if="isDark" />
        <img src="@/assets/logo/multiplai-okrx-logo.svg" class="h-[28px]" v-else />

        <button type="button" data-drawer-hide="drawer-navigation" aria-controls="drawer-navigation" class="text-gray-900 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 absolute top-2.5 end-2.5 inline-flex items-center justify-center dark:hover:bg-gray-600 dark:hover:text-white dark:text-black-400">
          <fa :icon="['fal', 'times']" class="text-xl" />
          <span class="sr-only">Close menu</span>
        </button>
      </div>

      <div class="py-6 overflow-y-auto">
        <div class="space-y-4">
          <!-- Navigation Links -->
          <a href="#platform" data-drawer-hide="drawer-navigation" class="block p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-black-700">
            Platform
          </a>
          <a href="#pricing" data-drawer-hide="drawer-navigation" class="block p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-black-700">
            Pricing
          </a>
          <a href="#contact" data-drawer-hide="drawer-navigation" class="block p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-black-700">
            Contact Us
          </a>

        <!-- Divider -->
        <div class="h-px bg-gray-600/40 my-12"></div>


          <!-- Auth Buttons -->
          <div class="space-y-4 mt-6">
            <router-link to="/" data-drawer-hide="drawer-navigation" class="block w-full border dark:border-gray-600 dark:text-gray-600 dark:hover:text-white dark:hover:border-[#4F23E2] border-[#4F23E2] text-[#4F23E2] px-6 py-2 rounded-full font-semibold hover:bg-[#4F23E2] hover:text-white transition text-center">
              Sign In
            </router-link>
            <router-link to="/signup" data-drawer-hide="drawer-navigation" class="block w-full bg-[#4F23E2] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#3a1bb3] transition text-center">
              Sign Up
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme/theme'
import { initFlowbite } from 'flowbite'

const isDark = computed(() => useThemeStore().theme === "dark")

const toggleTheme = () => {
  const nextTheme = useThemeStore().theme === "dark" ? "light" : "dark"
  useThemeStore().setTheme(nextTheme)
}

const themeMode = computed(() => {
  if (isDark.value) {
    return "Light Mode"
  } else {
    return "Dark Mode"
  }
})

onMounted(() => {
  initFlowbite()
})
</script>

<style scoped>
/* Add any additional styles here */
</style> 