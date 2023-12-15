<template>
    <!-- @vue-ignore -->
    <router-link :to="notificationRedirectRoute" class="flex flex-row" >
        <div class="w-[60px]">
            <img width="40" src="@/assets/images/notification/1on1/1on1_reminder.svg" />
        </div>
        <div class="w-[310px]">
            <span class="text-[0.78rem] text-[#535A78]"> Your <b>{{notification.data.one_on_one.name}}</b> will start in <b>{{notification.data.one_on_one.remind_minutes}} mins</b>.</span>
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
return { name: 'one_on_one.main', params: {one_on_one_id: props.notification.data.one_on_one_id}}
})

</script>