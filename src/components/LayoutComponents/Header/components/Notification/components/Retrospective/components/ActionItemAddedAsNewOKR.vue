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
            <div v-if="!okrxBrainstorm.parent">
                <span class="text-[0.78rem] text-[#535A78] dark:text-white"> A new OKRx <b>{{ okrxBrainstorm.objective_statement }}</b> has been created for you. *View Scoreboard*</span>
            </div>
            <div v-else>
                <span class="text-[0.78rem] text-[#535A78] dark:text-white"> A new xFactor has been added to your OKR <b>{{ okrxBrainstorm.parent.objective_statement }}</b>. *View Scoreboard*</span>
            </div>
           
            <div class="text-xs text-gray-500 dark:text-black-400">{{currentDate}}</div>
        </div>
    </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'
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



const notificationRedirectRoute = computed(() => {
   return '/'
})

const notifier = computed(() => {
 
    return props.notification.data.notifier
})

const okrxBrainstorm = computed(() => {
    return props.notification.data.okrxBrainstorm
})




</script>