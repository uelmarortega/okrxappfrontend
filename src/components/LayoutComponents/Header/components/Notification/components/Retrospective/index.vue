<template>
    <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600">
        <HuddleInvite  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveHuddleUserInvite'" />
        <RetrospectiveUserInvite  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveUserInvite'" />
        <RetrospectiveUserInviteWithoutNotification  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveUserInviteWithoutNotice'"/>
        <ConvertTotTask  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\ConvertToTaskNotification'"/>
        <ActionItemAddedAsNewOKR  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveNotificationToNewOKrx'"/>
        <ActionItemAddedAsNewOKR  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveNotificationToNewOKrxUser'"/>
        <ReportIsReady  :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveUser\\RetrospectiveFacilitatorNotification'"/>
        <RetrospectiveReminder :notification="notification" :current-date="currentDate" v-if="notification.type == 'App\\Notifications\\Retrospective\\RetrospectiveReminder'"/>
 </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO} from 'date-fns'
//related components
import HuddleInvite from './components/HuddleInvite.vue'
import RetrospectiveUserInvite from './components/RetrospectiveUserInvite.vue'
import RetrospectiveUserInviteWithoutNotification from './components/RetrospectiveUserInviteWithoutNotification.vue'
import ConvertTotTask from './components/ConvertToTask.vue'
import ActionItemAddedAsNewOKR from './components/ActionItemAddedAsNewOKR.vue';
import ReportIsReady from './components/ReportIsReady.vue';
import RetrospectiveReminder from './components/RetrospectiveReminder.vue';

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