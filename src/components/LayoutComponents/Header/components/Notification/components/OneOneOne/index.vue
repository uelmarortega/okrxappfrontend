<template>
    <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600">
        <MissedOneOnOne :notification="notification" :current-date="currentDate"
            v-if="notification.type == 'App\\Notifications\\OneOnOne\\MissedOneOnOne'" />
        <OneOnOneInvitation :notification="notification" :current-date="currentDate"
            v-if="notification.type == 'App\\Notifications\\OneOnOne\\OneOnOneInvitation'" />
        <OneOnOneReminder :notification="notification" :current-date="currentDate"
            v-if="notification.type == 'App\\Notifications\\OneOnOne\\OneOnOneReminder'" />
        <OneOnOneCompletion :notification="notification" :current-date="currentDate"
            v-if="notification.type == 'App\\Notifications\\OneOnOne\\OneOnOneCompletion'" />
        <OneOnOneDeletion :notification="notification" :current-date="currentDate"
            v-if="notification.type == 'App\\Notifications\\OneOnOne\\OneOnOneDeletion'" />
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO } from 'date-fns'
//related components
import MissedOneOnOne from './components/MissedOneOnOne.vue';
import OneOnOneInvitation from './components/OneOnOneInvitation.vue';
import OneOnOneReminder from './components/OneOnOneReminder.vue';
import OneOnOneCompletion from './components/OneOnOneCompletion.vue';
import OneOnOneDeletion from './components/OneOnOneDeletion.vue';
//type
import type { Notification } from '@/types/Notification/Notification'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';

const props = defineProps({
    notification: {
        type: Object as PropType<Notification>,
        required: true
    }
})

const currentDate = ref('')

onMounted(async () => {
    currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date)
    setInterval(() => {
        currentDate.value = formatDistance(parseISO(props.notification.created_at), new Date)
    }, 10000)

    oneOnOneStore().find(props.notification.data.one_on_one_id, {
        eager_loads: ['authOneOnOneUser'],
    }, null, true)
})
</script>