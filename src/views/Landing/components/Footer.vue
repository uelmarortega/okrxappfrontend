<template>
  <footer class="bg-[#020617] py-24">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
        <!-- Logo and Product Info -->
        <div class="space-y-4">
          <img src="@/assets/logo/multiplai-okrx-dark-logo.svg" class="h-[28px]" />
        </div>

        <!-- Quick Links -->
        <div class="space-y-6 pl-10">
          <router-link to="/signin" class="block text-white hover:text-white/80">Sign In</router-link>
          <router-link to="/signup" class="block text-white hover:text-white/80">Sign Up</router-link>
          <a href="#contact" class="block text-white hover:text-white/80">Contact Us</a>
        </div>

        <!-- Legal -->
        <div class="space-y-6 pl-10">
          <router-link to="/privacy" class="block text-white hover:text-white/80">Privacy Policy</router-link>
          <router-link to="/terms" class="block text-white hover:text-white/80">Terms of Use</router-link>
          <router-link to="/docs" class="block text-white hover:text-white/80">Documentation</router-link>
        </div>

        <!-- Social -->
        <div class="space-y-6 pl-10">
          <a href="#" target="_blank" rel="noopener noreferrer" class="block text-white hover:text-white/80">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer" class="block text-white hover:text-white/80">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer" class="block text-white hover:text-white/80">Instagram</a>
        </div>
      </div>

      <!-- Divider -->
      <div class="h-px bg-gray-600/40 my-12"></div>

      <!-- Bottom Section -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2 text-gray-600 dark:text-black-400">
          <span>Product of</span>
          <img src="@/assets/logo/multiplai-tech-logo.svg"/>
        </div>
        <div class="text-gray-600 dark:text-black-400">
          Copyright {{ new Date().getFullYear() }}. All Rights Reserved.
        </div>
      </div>
    </div>
  </footer>
</template>