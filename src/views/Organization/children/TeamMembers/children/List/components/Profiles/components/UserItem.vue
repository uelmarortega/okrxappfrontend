<template>
  <div class="flex">
    <div class="member">
      <UserAvatar :id="profile.user_id" class="rounded-full " :size="parseInt(size)" :user="user" isShowOnlineIndicator />
    </div>

    <div class="ml-3">
      <div class="font-medium text-left">
        {{ user.profile.full_name }}
      </div>
      <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left">
        {{ user.email || 'n/a' }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { isSameDay } from 'date-fns'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// store
import { userStore } from '@/stores/user'
import { organizationUserPresenceStore } from '@/stores/organization/organization_user_presence'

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

// temporarily set to true while member presences data is not yet ready
const isActive = computed(() => {
  return isOnline.value
})

const isOnline = computed(() => organizationUserPresenceStore().onlineUsers.find(i => i.user_id == props.profile.user_id) != null)

const isBirthdayToday = computed(() => {
  if (props.profile.birth_day && props.profile.birth_month) {
    var birth_date = new Date()
    birth_date.setDate(parseInt(props.profile.birth_day))
    birth_date.setMonth(parseInt(props.profile.birth_month) - 1)

    return isSameDay(birth_date, new Date())
  }
})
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
