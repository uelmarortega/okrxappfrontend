<template>
  <Teleport to="body">
    <div v-if="isRendered" class="fixed inset-0 z-[100] shadow-xl" :class="{ 'bg-neutral-500/50': onClick }">
      <div class="absolute top-0 right-0 z-[101] flex h-full w-[400px] max-w-full flex-col bg-white dark:bg-black-700"
        ref="notificationPanel" :class="[{ 'dismiss': !onClick }, { 'selected': onClick }]">
        <div class="p-4 border-b-2 dark:border-b-gray-600 dark:border-b">
          <span class="font-bold dark:!text-white">Notifications</span>
          <Fa :icon="['fal', 'times']"
            class="text-gray-600 cursor-pointer float-right hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click="onClick = false" />
        </div>

        <div ref="scrollbar" class=" overflow-y-auto grow" @click="onClick = false">
          <div v-if="isChecked">
            <div v-if="hasNotification">
              <div v-for="(notification, index) in notificationStore().entries"
                :key="'notification_id' ? notification['notification_id'] : index" @click="$emit('closeNotification')">
                <HuddleNotification :notification="notification" v-if="isMatch('huddle', notification.type)" />
                <OneOnOne :notification="notification" v-if="isMatch('one_on_one', notification.type)" />
                <WinWinNotification :notification="notification" v-if="isMatch('win_win', notification.type)" />
                <RetrospectiveNotification :notification="notification"
                  v-if="isMatch('retrospective', notification.type)" />
                <ReportOut :notification="notification" v-if="isMatch('report_out', notification.type)" />
                <CoachingLogNotification :notification="notification"
                  v-if="isMatch('coaching_log', notification.type)" />
                <FeedbackNotification :notification="notification"
                  v-if="isMatch('feedback', notification.type)" />
              </div>
              <LoaderPlaceholder v-if="!isLoaded" class="p-5" />
            </div>
            <div class="p-4" v-else>
              <span class="text-gray-600 text-[14px] dark:text-black-400">No Notifications</span>
            </div>
          </div>
          <div v-else>
            <LoaderPlaceholder class="p-5" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
//npm
import { ref, computed, watch, onBeforeUnmount } from 'vue';
import { useInfiniteScroll, onClickOutside } from '@vueuse/core'
//store
import { notificationStore } from '@/stores/notification';
//atom component
import LoaderPlaceholder from '../components/LoaderPlaceHolder.vue';
//related component
import HuddleNotification from './Huddle/index.vue'
import WinWinNotification from './WinWin/index.vue'
import OneOnOne from './OneOneOne/index.vue'
import RetrospectiveNotification from './Retrospective/index.vue'
import ReportOut from './ReportOut/index.vue'
import CoachingLogNotification from './CoachingLog/index.vue'
import FeedbackNotification from './Feedback/index.vue'

const scrollbar = ref<HTMLElement | null>(null)
const notificationPanel = ref(null)
const isLoaded = ref(false)
const isChecked = ref(false)
const onClick = ref(false)
const isRendered = ref(false)
const dataCount = ref(0)
const ANIMATION_DURATION_MS = 300
let dismissTimeout: number | undefined

function fetch() {
  if (dataCount.value == 15 || dataCount.value == 0 || isFromWebsocket.value) {
    isLoaded.value = false
    notificationStore().fetch()?.then((data: any) => {
      dataCount.value = data.data.data.length
      setTimeout(() => {
        isLoaded.value = true
      }, 1000);
    }).finally(() => isChecked.value = true)
  }
}

useInfiniteScroll(
  scrollbar,
  () => {
    if (isLoaded.value) {
      fetch()
    }
  },
  { distance: 10 }
)

const hasNotification = computed(() => {
  return notificationStore().entries.length > 0
})

const isFromWebsocket = computed(() => {
  return notificationStore().entries[0] && isNaN(Number(notificationStore().entries[0].notification_id)) ? true : false
})

onClickOutside(notificationPanel, () => {
  onClick.value = false
})

function isMatch(component: string, type: any) {
  var notification_types = {
    "huddle": "App\\Notifications\\Huddle",
    "win_win": "App\\Notifications\\WinWin",
    "one_on_one": "App\\Notifications\\OneOnOne",
    "retrospective": "App\\Notifications\\Retrospective",
    "report_out": "App\\Notifications\\ReportOut",
    "coaching_log": "App\\Notifications\\CoachingLog",
    "feedback": "App\\Notifications\\Feedback",
  }
  return type.includes(notification_types[component as keyof typeof notification_types])
}

function notificationShow() {
  if (!hasNotification.value || isFromWebsocket.value) {
    if (isFromWebsocket.value) {
      var entry: any = []
      notificationStore().entries = entry
    }
    fetch()

  } else {
    isChecked.value = true
  }

  onClick.value = !onClick.value
}

defineExpose({
  notificationShow
})

watch(() => onClick.value, () => {
  if (onClick.value) {
    if (notificationStore().unread_notifications_count > 0) {
      notificationStore().markAllAsRead()
      dataCount.value = 0
    }
  }
})

watch(() => onClick.value, (isOpen) => {
  if (dismissTimeout) {
    window.clearTimeout(dismissTimeout)
    dismissTimeout = undefined
  }

  if (isOpen) {
    isRendered.value = true
    return
  }

  dismissTimeout = window.setTimeout(() => {
    isRendered.value = false
    dismissTimeout = undefined
  }, ANIMATION_DURATION_MS)
}, { immediate: true })

onBeforeUnmount(() => {
  if (dismissTimeout) {
    window.clearTimeout(dismissTimeout)
  }
})

</script>
<style lang="scss" scoped>
.loading-indicator {
  position: absolute;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  background-color: hsla(0, 0%, 100%, 0.3);

  .spinner {
    position: absolute;
    width: 300px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

::-webkit-scrollbar {
  width: 7px;
  /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent;
  /* Color of the tracking area */
}

::-webkit-scrollbar-track:hover {
  background: #f1f1f1;
  /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  /* Color of the scroll thumb */
  border-radius: 5px;
  /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f;
  /* Color of the thumb on hover */

}

.selected {
  animation: slide-in 0.3s forwards;
  -webkit-animation: slide-in 0.3s forwards;
}

.dismiss {
  animation: slide-out 0.3s forwards;
  -webkit-animation: slide-out 0.3s forwards;
}

@keyframes slide-in {
  0% {
    -webkit-transform: translateX(100%);
  }

  100% {
    -webkit-transform: translateX(0%);
  }
}

@-webkit-keyframes slide-in {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(0%);
  }
}

@keyframes slide-out {
  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(100%);
  }
}

@-webkit-keyframes slide-out {
  0% {
    -webkit-transform: translateX(0%);
  }

  100% {
    -webkit-transform: translateX(100%);
  }
}
</style>
