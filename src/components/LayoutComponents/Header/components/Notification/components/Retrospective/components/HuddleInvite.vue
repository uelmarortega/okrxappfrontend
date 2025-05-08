<template>
    <!-- @vue-ignore -->
    <router-link :to="notificationRedirectRoute" class="flex">
        <div class="w-[60px]">
            <img width="40" src="@/assets/images/notification/retrospective/retrospective_primary.svg" class="dark:bg-white rounded-full" />
          </div>
        <div class="w-[310px]">
            <span class="text-[0.78rem] text-[#535A78] dark:text-white"> Your huddle group has been invited to the <b>{{retrospective.name}}</b>. *Join the retrospective.*</span>
            <div class="text-xs text-gray-500 dark:text-black-400">{{currentDate}}</div>
        </div>
    </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'

const props = defineProps({
    notification: {
        type: Object as PropType<Notification>,
        required: true
    },
    currentDate: {
        type: String,
        required: true
    }
})

const retrospective = computed(() => {
    return props.notification.data.retrospective
})
const notificationRedirectRoute = computed(() => {
    return { name: 'retrospective.introduction', params: { retrospective_id: retrospective.value.retrospective_id } }
})
</script>