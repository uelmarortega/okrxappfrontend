<template>
    <div class="border-b hover:bg-[#f8f8f8] p-3">
        <OngoingHuddleReminder :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\OnGoingHuddleReminder'"/>
        <AttendedHuddle :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\AttendedHuddle'" />
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO} from 'date-fns'
//related components
import OngoingHuddleReminder from './components/OngoingHuddleReminder.vue';
import AttendedHuddle from './components/AttendedHuddle.vue';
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