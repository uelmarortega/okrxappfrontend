<template>
    <div class="member" v-tippy="member.user.profile.full_name">
        <UserAvatar class="user-avatar" :size="32" :user="member.user"/>
    </div>
</template>
<script>
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

export default {
    props: {
        member: {
            type: Object,
            required: true
        }
    },
    components: {
        UserAvatar
    }
}
</script>
<style lang="scss" scoped>
.member {
    position: relative;
    .user-avatar {
        border-radius: 50%;
        border: 3px solid white;
        background: white;
        &:hover {
            border-color: #0be881;
        }
    }

    .dark & .user-avatar {
        border: 1px solid #787E95 !important;
    }

    &:hover {
        z-index: 1;
    }
}
</style>