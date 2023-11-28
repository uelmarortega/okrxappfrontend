<template>
    <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4">
        <WinWinInitiate :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinInititiationNotification'"/>
        <WinWinCompletion :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinReportCompletion'"/>
        <WinWinSessionStarted :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\SendUserWinWinSessionStarted'"/>
        <WinWinAssignFeedback :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinFeedbackFormReminder'"/>
        <WinWinClientPocFeedbackReminder :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinClientPocFeedbackFormReminder'"/>
        <WinWinFacilitator :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\SendFacilitatorNotification'"/>
        <WinWinCompleted360FeedbackForm :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\SendFeedbackFormNotifcationCompleted'"/>
        <WinWinSessionReminder :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinReportReminder'"/>
        <WinWinSessionReminderWeek :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\WinWin\\WinWinReportReminderWeek'"/>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO} from 'date-fns'
//related components
import WinWinInitiate from './components/WinWinInititate.vue'
import WinWinCompletion from './components/WinWinCompletion.vue'
import WinWinSessionStarted from './components/WinWinSessionStarted.vue'
import WinWinAssignFeedback from './components/WinWinAssignFeedback.vue'
import WinWinClientPocFeedbackReminder from './components/WinWinClientPocFeedbackReminder.vue'
import WinWinFacilitator from './components/WinWInFacilitator.vue'
import WinWinCompleted360FeedbackForm from './components/WinWinCompleted360FeedbackForm.vue';
import WinWinSessionReminder from './components/WinWInSessionReminder.vue'
import WinWinSessionReminderWeek from './components/WinWinSessionReminderWeek.vue';

//type
import type { Notification } from '@/types/Notification/Notification'

const props = defineProps({
    notification:{
        type: Object as PropType<Notification>,
        required:true
    }
})

const currentDate = ref('')

onMounted(async() => {
    currentDate.value =  formatDistance(parseISO(props.notification.created_at), new Date)
        setInterval(() => {
            currentDate.value =  formatDistance(parseISO(props.notification.created_at), new Date)
        }, 10000)
})
</script>