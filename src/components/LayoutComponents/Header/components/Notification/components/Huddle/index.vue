<template>
    <div class="border-b hover:bg-[#f8f8f8] py-3 pl-4 dark:border-b-gray-600 dark:hover:bg-black-600">
        <OngoingHuddleReminder :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\OnGoingHuddleReminder'"/>
        <AttendedHuddle :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\AttendedHuddle'" />
        <HuddleAssessor :notification="notification"  :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleAssessor'"/>
        <HuddleMissed :notification="notification"  :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\MissedHuddle'"/>
        <HuddleNewMember :notification="notification"  :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleNewMember'"/>
        <HuddleRated :notification="notification"  :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleRated'"/>
        <PreHuddleReminder :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\PreHuddleReminder'"/>
        <HuddleNewObserver :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleNewObserver'"/>
        <HuddleUpdate :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleUpdate'"/>
        <HuddleAdded :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleUserCreated'"/>
        <HuddleAdded :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleCreated'"/>
        <TeamBirthdayWeekly  :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleTeamBirthdayNotification'"/>
        <TeamBirthDayThisDay  :notification="notification" :current-date="currentDate" v-if="notification.type=='App\\Notifications\\Huddle\\HuddleTeamBirthdayNotificationThisDay'"/>
   </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { formatDistance, parseISO} from 'date-fns'
//related components
import OngoingHuddleReminder from './components/OngoingHuddleReminder.vue';
import AttendedHuddle from './components/AttendedHuddle.vue';
import HuddleAssessor from './components/HuddleAssessor.vue';
import HuddleMissed from './components/HuddleMissed.vue';
import HuddleNewMember from './components/HuddleNewMember.vue';
import HuddleRated from './components/HuddleRated.vue';
import PreHuddleReminder from './components/PreHuddleReminder.vue';
import HuddleNewObserver from './components/HuddleNewObserver.vue'
import HuddleUpdate from './components/HuddleUpdate.vue';
import HuddleAdded from './components/HuddleAdded.vue';
import TeamBirthdayWeekly from './components/TeamBirthdayWeekly.vue';
import TeamBirthDayThisDay from './components/TeamBirthDayThisDay.vue';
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