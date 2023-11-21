<template>
    <router-link :to="notificationRedirectRoute" class="flex" >
        <div class="w-[70px]">
            <img width="65" src="@/assets/images/notification/huddle/huddle_new_member.svg" />
        </div>
        <div class="ml-3">
            <span class="text-[0.78rem] text-[#535A78]"> A new team member <b>{{notification.data?.member.user.profile.first_name}} {{notification.data?.member.user.profile.last_name}}</b> was added to your <b>{{notification.data?.huddle_name}}</b>.</span>
            <div class="text-xs text-gray-500">{{currentDate}}</div>
        </div>
    </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'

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

const notificationRedirectRoute = computed(() => {
    return { name: 'huddle.main', params: {huddle_id: props.notification.data.huddle_id}}
})

</script>