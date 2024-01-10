<template>
    <div class="relative h-[50px] w-[50px]" :class="avatarGroupClass" v-if="limitedHuddleUsers.length > 0">
        <UserAvatar :user="limitedHuddleUsers[0]" class="first-avatar" v-if="limitedHuddleUsers.length > 1"/>
        <UserAvatar :user="limitedHuddleUsers[1]" class="second-avatar" v-if="limitedHuddleUsers.length > 1"/>
        <UserAvatar :user="limitedHuddleUsers[2]" class="third-avatar" v-if="limitedHuddleUsers.length > 2"/>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType} from 'vue';
//type
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
//store
import { userStore } from '@/stores/user'

const props = defineProps({
    huddleUsers: {
        type: Object as PropType<HuddleUser[]>,
        required: true
    },
})


const limitedHuddleUsers = computed(() => {
    var users:any[]= [];
    props.huddleUsers.filter((i) => {
        if(users.length < 3){
            users.push(userStore().entries.find((x) => x.user_id === i.user_id))
        }
    })
    return users
})

const avatarGroupClass = computed(() => {
    switch(limitedHuddleUsers.value.length) {
                case 1:
                    return 'one-avatar'
                case 2:
                    return 'two-avatars'
                default:
                    return 'three-avatars'
            }
})


</script>
<style scoped>
    .first-avatar, .second-avatar, .third-avatar {
        position: absolute;
    }
  
    .one-avatar.first-avatar {
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
        }
    .two-avatars.first-avatar {
            bottom: 0px;
            left: 0px;
        }
    .two-avatars .second-avatar {
            right: 0px;
            top: 0px;
        }

    .three-avatars .first-avatar {
            bottom: 0px;
            left: 0px;
        }
    .three-avatars   .second-avatar {
            left: 50%;
            top: 0px;
            transform: translateX(-50%);
        }
    .three-avatars .third-avatar {
            right: 0px;
            bottom: 0px;
        }
</style>