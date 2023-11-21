<template>
    <router-link :to="notificationRedirectRoute" class="flex" >
        <div class="w-[50px]">
            <img width="40" src="@/assets/images/notification/huddle/huddle_rate_assign.svg" />
        </div>
        <div class="ml-2">
            <span class="text-[0.78rem] text-[#535A78]">You have been assigned to rate the <b>{{notification.data.huddle_name}}</b></span>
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
       //To route huddle assessment
       return '/'
})

</script>