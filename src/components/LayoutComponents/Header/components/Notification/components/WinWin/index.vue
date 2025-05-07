<template>
  <WinWinInitiate
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-if="notification.type == 'App\\Notifications\\WinWin\\WinWinInititiationNotification'"
  />
  <WinWinCompletion
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\WinWinReportCompletion'"
  />
  <WinWinSessionStarted
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\SendUserWinWinSessionStarted'"
  />
  <WinWinAssignFeedback
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\WinWinFeedbackFormReminder'"
  />
  <WinWinClientPocFeedbackReminder
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="
      notification.type == 'App\\Notifications\\WinWin\\WinWinClientPocFeedbackFormReminder'
    "
  />
  <WinWinFacilitator
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\SendFacilitatorNotification'"
  />
  <WinWinCompleted360FeedbackForm
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="
      notification.type == 'App\\Notifications\\WinWin\\SendFeedbackFormNotifcationCompleted'
    "
  />
  <WinWinSessionReminder
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\WinWinReportReminder'"
  />
  <WinWinSessionReminderWeek
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\WinWinReportReminderWeek'"
  />
  <ClientFeedbackFormCompletedNotification
    class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600"
    :notification="notification"
    :current-date="currentDate"
    v-else-if="notification.type == 'App\\Notifications\\WinWin\\ClientFeedbackFormCompletedNotification'"
  />
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
import { formatDistance, parseISO } from 'date-fns'

//related components
import WinWinInitiate from './components/WinWinInititate.vue'
import WinWinCompletion from './components/WinWinCompletion.vue'
import WinWinSessionStarted from './components/WinWinSessionStarted.vue'
import WinWinAssignFeedback from './components/WinWinAssignFeedback.vue'
import WinWinClientPocFeedbackReminder from './components/WinWinClientPocFeedbackReminder.vue'
import WinWinFacilitator from './components/WinWInFacilitator.vue'
import WinWinCompleted360FeedbackForm from './components/WinWinCompleted360FeedbackForm.vue'
import WinWinSessionReminder from './components/WinWInSessionReminder.vue'
import WinWinSessionReminderWeek from './components/WinWinSessionReminderWeek.vue'
import ClientFeedbackFormCompletedNotification from './components/ClientFeedbackFormCompletedNotification.vue'

//type
import type { Notification } from '@/types/Notification/Notification'

const props = defineProps({
  notification: {
    type: Object as PropType<Notification>,
    required: true
  }
})

const currentDate = ref('')

onMounted(async () => {
  currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date())
  setInterval(() => {
    currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date())
  }, 10000)
})
</script>
