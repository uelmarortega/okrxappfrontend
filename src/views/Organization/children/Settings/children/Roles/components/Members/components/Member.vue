<template>
    <div class="member" v-tippy="member.profile.full_name">
        <a href="javascript:void(0)">
            <UserAvatar :size="32" :user="member" class="user-avatar mr-1 rounded-full"/>
        </a>
    </div>
</template>
<script>
// @atomic-design components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

export default {
    components: {
        UserAvatar
    },
    props: {
        member: {
            type: Object,
            required: true
        }
    }
}
</script>
<style lang="scss" scoped>
.member {
    position: relative;
    .user-avatar {
        border: 3px solid white;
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