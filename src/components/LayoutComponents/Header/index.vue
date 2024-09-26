<template>
  <div class="border-b border-solid h-13 position-relatize z-1000 p-2 pl-4 flex">
    <AppLauncher class="mr-2" />
    <img src="@/assets/logo/okrx-logo.svg" class="mr-5 w-[130px]" />
    <RecordingIndicator />
    <Transcriber />

    <div class="ml-auto flex items-center" v-if="auth">
      <!-- <button class="text-gray-600 cursor-pointer border-none outline-none hover:text-blue-500 mx-2" data-prodcamp-changelog v-b-tooltip.hover.bottom="'What\'s New'">
        <Fa :icon="['fal', 'bullhorn']" />
      </button> -->
      <button class="text-gray-600 cursor-pointer border-none outline-none hover:text-blue-500 mx-2"
        @click="openFeedbackWidget" v-tippy="{ content: 'Share Feedback', placement: 'bottom' }">
        <Fa :icon="['fal', 'comment-alt-smile']" />
      </button>
      <div class="mx-2">
        <Notification />
      </div>
      <div class="pr-3">
        <GeneralNotes />
      </div>

      <div class="pr-5">
        <Versions />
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

// store
import { authStore } from '@/stores/auth'

// libs
import _Prodcamp from '@/lib/Prodcamp';

// relative components
import UserDropdown from './components/UserDropdown.vue'
import AppLauncher from './components/AppLauncher/index.vue'
import Notification from './components/Notification/index.vue'
import GeneralNotes from './components/GeneralNotes/index.vue'
import RecordingIndicator from './components/RecordingIndicator.vue'
import Transcriber from './components/Transcriber.vue';
import Versions from '../../atomic-design/molecules/Versions.vue'


const auth = computed(() => authStore().user)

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
