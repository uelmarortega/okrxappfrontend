<template>
  <div class="member" :class="{ 'pr-3': !last }" v-tippy="member.user.profile.full_name">
    <UserAvatar class="user-avatar" :class="[isSelected ? '!border-green-500' : '']" :size="32" :user="member.user" />
    <div v-tippy="'Leader'" v-if="member.role === 'leader'"
      class="absolute w-5 h-5 bg-white shadow-md rounded-full bottom-[-2px] right-[9px] border">
      <Fa :icon="['fal', 'flag']" class="text-success text-[10px] absolute-center"></Fa>
    </div>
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
    },
    last: {
      type: Boolean,
      default: false
    },
    isSelected: {
      type: Boolean,
      default: false
    }
  },
  components: {
    UserAvatar
  },
}
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  .user-avatar {
    border-radius: 50%;
    border: 3px solid white;
    background: white;
  }

  .dark & .user-avatar {
    border: 1px solid #787E95 !important;
}
}
</style>