<template>
  <div
    class="items-center px-4 min-h-[50px] bg-white shadow-[0_5px_16px_-8px_rgba(0,0,0,0.1)] border-b z-50 flex dark:bg-black-800 dark:border-b-gray-800">
    <AppLauncher class="mr-2" />
    <img src="@/assets/logo/multiplai-okrx-dark-logo.svg" class="mr-5 h-[28px]" v-if="isDark" />
    <img src="@/assets/logo/multiplai-okrx-logo.svg" class="mr-8 h-[28px]" v-else />
    <RecordingIndicator />
    <Transcriber />

    <div class="ml-auto flex items-center" v-if="auth">
      <!-- <button class="text-gray-600 cursor-pointer border-none outline-none hover:text-indigo-500 mx-2" data-prodcamp-changelog v-b-tooltip.hover.bottom="'What\'s New'">
        <Fa :icon="['fal', 'bullhorn']" />
      </button> -->
      <RouterLink
        :to="{ name: 'help_guide' }"
        class="text-gray-600 cursor-pointer border-none outline-none hover:text-indigo-500 mx-2 dark:hover:text-white dark:text-black-400"
        v-tippy="'Help Guide'"
      >
        <Fa :icon="['fal', 'book-open']" />
      </RouterLink>
      <button
        class="text-gray-600 cursor-pointer border-none outline-none hover:text-indigo-500 mx-2 dark:hover:text-white dark:text-black-400"
        @click="openFeedbackWidget" v-tippy="{ content: 'Share Feedback', placement: 'bottom' }">
        <Fa :icon="['fal', 'comment-alt-smile']" />
      </button>
      <div class="mx-2">
        <Notification />
      </div>
      <div class="pr-4">
        <GeneralNotes />
      </div>
      <div class="pr-5">
        <button @click="toggleTheme"
          class="relative w-12 h-6 flex items-center bg-gray-300 dark:bg-black-700 rounded-full p-1 transition duration-300"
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

      <div class="profile-setting-info">
        <h6 class="font-bold text-right capitalize text-gray-700 dark:text-white">{{ auth.profile?.full_name }}</h6>
        <p class="text-right text-sm font-semibold text-gray-500 dark:text-black-400">{{ auth.profile?.role }}</p>
      </div>
      <UserDropdown class="ml-3" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// store
import { authStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme/theme';

// libs
import _Prodcamp from '@/lib/Prodcamp';

// relative components
import UserDropdown from './components/UserDropdown.vue'
import AppLauncher from './components/AppLauncher/index.vue'
import Notification from './components/Notification/index.vue'
import GeneralNotes from './components/GeneralNotes/index.vue'
import RecordingIndicator from './components/RecordingIndicator.vue'
import Transcriber from './components/Transcriber.vue';

const auth = computed(() => authStore().user)

const isDark = computed(() => useThemeStore().theme === "dark");
const toggleTheme = () => {
  const nextTheme = useThemeStore().theme === "dark" ? "light" : "dark";
  useThemeStore().setTheme(nextTheme);
};

const themeMode = computed(() => {
  if (isDark.value) {
    return "Light Mode"
  } else {
    return "Dark Mode"
  }
})

// function
function openFeedbackWidget() {
  var feedback_widget = document.querySelector('.prodcamp-widget_layout');

  if (feedback_widget?.classList.contains('-minimized')) {
    _Prodcamp.openFeedbackWidget();
  } else {
    _Prodcamp.closeFeedbackWidget();
  }
}
</script>