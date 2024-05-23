<template>
  <div class="flex" v-if="user">
    <router-link :to="{ name: 'member', params: { member_id: user.user_id } }">
      <div class="member" >
          <UserAvatar
            :id="profile.user_id"
            class="rounded-full"
            :size="parseInt(size)"
            :user="user"
            isShowOnlineIndicator
          />
      </div>
    </router-link>
    <div class="ml-3" v-if="user">
      <router-link :to="{ name: 'member', params: { member_id: user.user_id } }">
        <div class="font-medium text-left">
          {{ user.profile?.full_name ?? 'Unnamed' }}
        </div>
      </router-link>
      <a class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left cursor-pointer hover:text-blue-500" :href="`mailto:${user.email}`">
        {{ user.email || 'n/a' }}
      </a>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// store
import { userStore } from '@/stores/user'

const props = defineProps({
  profile: {
    type: Object,
    required: true
  },
  size: {
    type: String,
    default: '32',
    required: true
  },
  showOnlineIndicator: Boolean
})

//computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.profile.user_id)
)
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }

  .active-indicator {
    position: absolute;
    bottom: 0px;
    right: 0px;
    transform: translateX(10%) translateY(10%);
    z-index: 1;

    &.active-indicator-small {
      div {
        height: 10px;
        width: 10px;
      }
    }

    div {
      height: 15px;
      width: 15px;
      border-radius: 50%;
      border: 2px solid white;
    }

    .bg-success {
      background-color: #34d188 !important;
    }

    .bg-danger {
      background-color: #ff4e66 !important;
    }
  }

  .birthday-indicator {
    position: absolute;
    top: -5px;
    left: 0px;
    z-index: 1;
  }

  &::after {
    position: absolute;
    content: '';
    height: 100%;
    width: 100%;
    left: 0px;
    top: 0px;
  }
}
</style>
