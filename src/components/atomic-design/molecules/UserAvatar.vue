<template>
  <div class="relative">
    <Avatar v-if="user && user.picture_url" :value="user.picture_url" />
    <div
      v-else
      class="flex rounded-full bg-slate-50 border text-slate-950 relative"
      :style="{
        width: `${props.size}px`,
        height: `${props.size}px`,
        fontSize: `${props.size / 2.5}px`
      }"
    >
      <div v-if="user && user.profile" class="absolute-center font-semibold uppercase">
        {{ user.profile?.initials }}
      </div>
    </div>

    <div
      :id="'active-indicator-' + user.profile?.user_id"
      v-if="isShowOnlineIndicator"
      class="active-indicator"
    >
      <div
        :class="isOnline ? 'bg-success' : 'bg-danger'"
        :style="{
          width: `${props.size / 3}px`,
          height: `${props.size / 3}px`
        }"
      ></div>
    </div>

    <Tooltip
      v-if="isShowOnlineIndicator"
      ref="tooltip"
      :triggerElId="'active-indicator-' + user.profile?.user_id"
      placement="top"
      size="sm"
      class="w-[60px] text-center"
    >
      <div :class="isOnline ? 'text-success' : 'text-danger'">
        {{ isOnline ? 'online' : 'offline' }}
      </div>
    </Tooltip>

    <!-- birthday indicator -->
    <div
      :id="'birthday-indicator-' + user.profile?.user_id"
      v-if="isBirthdayToday"
      class="birthday-indicator text-danger"
    >
      <Fa :icon="['fas', 'cake-candles']" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { isSameDay } from 'date-fns'

// common components
import { computed, type PropType } from 'vue'
import Avatar from '../atoms/Avatar.vue'
import type { User } from '@/types/User/User'
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// stores
import { organizationUserPresenceStore } from '@/stores/organization/organization_user_presence'

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  },
  size: {
    type: Number,
    default: 32
  },
  isShowOnlineIndicator: {
    type: Boolean,
    default: false
  }
})

// computed
const isOnline = computed(
  () =>
    organizationUserPresenceStore().onlineUsers.find((i) => i.user_id == props.user.user_id) != null
)
const isBirthdayToday = computed(() => {
  if (props.user?.profile?.birth_day && props.user?.profile?.birth_month) {
    var birth_date = new Date()
    birth_date.setDate(parseInt(props.user.profile?.birth_day))
    birth_date.setMonth(parseInt(props.user.profile?.birth_month) - 1)

    return isSameDay(birth_date, new Date())
  }

  return null
})
</script>

<style lang="scss" scoped>
.active-indicator {
  position: absolute;
  bottom: 0px;
  right: 0px;
  transform: translateX(10%) translateY(10%);
  z-index: 1;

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
</style>
