<template>
  <div class="avatar-group" v-if="users.length > 0" :class="avatarGroupClass">
    <UserAvatar class="first-avatar" :size="users.length == 1 ? 40 : 32" :user="users[0]" />
    <UserAvatar class="second-avatar" v-if="users[1]" :size="32" :user="users[1]" />
    <UserAvatar class="third-avatar" v-if="users[2]" :size="32" :user="users[2]" />
  </div>
</template>
<script lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// custom types
import type { User } from '@/types/User/User'

// common components
import UserAvatar from './UserAvatar.vue'

export default {
  props: {
    users: {
      type: Array as PropType<User[]>,
      required: true
    }
  },
  components: {
    UserAvatar
  },
  computed: {
    avatarGroupClass() {
      switch (this.users.length) {
        case 1:
          return 'one-avatar'
        case 2:
          return 'two-avatars'
        default:
          return 'three-avatars'
      }
    }
  },
}
</script>
<style lang="scss" scoped>
.avatar-group {
  position: relative;
  height: 50px;
  width: 50px;

  .first-avatar,
  .second-avatar,
  .third-avatar {
    position: absolute;
  }

  &.one-avatar {
    .first-avatar {
      top: 50%;
      left: 50%;
      transform: translateX(-50%) translateY(-50%);
    }
  }

  &.two-avatars {
    .first-avatar {
      bottom: 0px;
      left: 0px;
    }

    .second-avatar {
      right: 0px;
      top: 0px;
    }
  }

  &.three-avatars {
    .first-avatar {
      bottom: 0px;
      left: 0px;
    }

    .second-avatar {
      left: 50%;
      top: 0px;
      transform: translateX(-50%);
    }

    .third-avatar {
      right: 0px;
      bottom: 0px;
    }
  }
}
</style>