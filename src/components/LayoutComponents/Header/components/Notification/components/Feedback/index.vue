<template>
  <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600">
    <FeedbackCreated
      :notification="notification"
      :current-date="currentDate"
      v-if="notification.type == 'App\\Notifications\\Feedback\\FeedbackCreated'"
    />
    <FeedbackStatusChanged
      :notification="notification"
      :current-date="currentDate"
      v-if="notification.type == 'App\\Notifications\\Feedback\\FeedbackStatusChanged'"
    />
  </div>
</template>
<script setup lang="ts">
// npm
import { ref, type PropType, onMounted } from 'vue'
import { formatDistance, parseISO } from 'date-fns'
// types
import type { Notification } from '@/types/Notification/Notification'
// relative components
import FeedbackCreated from './components/FeedbackCreated.vue'
import FeedbackStatusChanged from './components/FeedbackStatusChanged.vue'

const props = defineProps({
  notification: {
    type: Object as PropType<Notification>,
    required: true
  }
})

const currentDate = ref('')

onMounted(() => {
  currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date())
  setInterval(() => {
    currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date())
  }, 10000)
})
</script>
