<template>
    <!-- @vue-ignore -->
    <router-link :to="notificationRedirectRoute" class="flex" >
        <div class="w-[60px]">
            <UserAvatar
                :user="notifier"
                :size="45"
                class="w-[45px] h-[45px] items-center"
            />
        </div>
        <div class="w-[310px]">
            <span class="text-[0.78rem] text-[#535A78]"> A new task <b>{{ task.title }}</b> has been assigned to you. *View Task.*</span>
            <div class="text-xs text-gray-500">{{currentDate}}</div>
        </div>
    </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'
//related component
import RetrospectiveIcon from './RetrospectiveIcon.vue';
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
    notification:{
        type: Object as PropType<Notification>,
        required:true
    },
    currentDate:{
        type:String,
        required:true
    }
})

const task = computed(() => {
    return props.notification.data.task
})


const notificationRedirectRoute = computed(() => {
   return '/'
})

const notifier = computed(() => {
    return props.notification.data.notifier
})




</script>