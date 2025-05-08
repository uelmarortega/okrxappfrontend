<template>
    <div class="flex" v-if="user">
        <div class="flex items-start">
            <UserAvatar :user="user"/>
        </div>
        <div class="ml-2" >
            <div class="line-clamp-1 dark:text-white" >
                {{ user.profile!.full_name }}
            </div>
            <div class="text-sm line-clamp-1 dark:text-black-400">
                {{ Position.extractPositionTitle(user) }}
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType} from 'vue';
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
//type
import type { User } from '@/types/User/User'
//lib
import Position from '@/lib/Position'

defineProps({
  user: {
    type: Object as PropType<User>,
    default: null
  }
})


</script>