<template>
    <div class="flex items-center">
        <div class="p-1">
            <Fa :id="'notification'" :icon="['fal', 'bell']"
                class="text-gray-600 cursor-pointer border-none outline-none hover:text-indigo-500 dark:hover:text-white dark:text-black-400"
                :class="{ 'notification-bell-active': onClick }" @click="notificationShow" v-tippy="'Notifications'" />
        </div>
        <div v-if="notificationStore().meta && notificationStore().unread_notifications_count">
            <span class="inline-flex items-center rounded-md bg-[#FF4E66] px-1 text-[11px] font-extrabold text-white">
                {{ notificationStore().unread_notifications_count > 5 ? '5+' :
                    notificationStore().unread_notifications_count }}
            </span>
        </div>

    </div>
    <NotificationLists ref="notificationRef" />
</template>
<script setup lang="ts">
//npm
import { onMounted, ref } from 'vue';

//relative components
import NotificationLists from './components/index.vue'

//store
//store
import { notificationStore } from '@/stores/notification';


const onClick = ref(false)
const notificationRef = ref()

function notificationShow() {
    notificationRef.value.notificationShow()
}

onMounted(() => {
    notificationStore().fetchUnreadNotificationsCount()
    notificationStore().listen()
})

</script>