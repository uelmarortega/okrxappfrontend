<template>
  <div class="relative">
    <Avatar @imageLoaded="isImageLoaded = true" :style="{
      width: `${props.size}px`,
      height: `${props.size}px`,
    }" v-show="user && user.profile?.avatar && isImageLoaded" :value="user.profile?.avatar" />
    <div v-if="!(user && user.profile?.avatar && isImageLoaded)"
      class="flex rounded-full bg-slate-50 border text-slate-950" :style="{
        width: `${props.size}px`,
        height: `${props.size}px`,
        fontSize: `${props.size / 2.5}px`
      }">
      <div v-if="user && user.profile" class="absolute-center font-semibold uppercase">
        {{ user.profile?.initials }}
      </div>
    </div>

    <div :id="'active-indicator-' + user.profile?.user_id" v-if="isShowOnlineIndicator" class="active-indicator"
      v-tippy="{ content: tooltipContent, placement: 'top' }">
      <div :class="isOnline ? 'bg-success' : 'bg-danger'" :style="{
        width: `${props.size / 3}px`,
        height: `${props.size / 3}px`
      }"></div>
    </div>

    <!-- birthday indicator -->
    <div :id="'birthday-indicator-' + user.profile?.user_id" v-if="isBirthdayToday"
      class="birthday-indicator text-danger">
      <Fa :icon="['fas', 'cake-candles']" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { isSameDay } from 'date-fns'

// common components
import { computed, ref, type PropType } from 'vue'
import Avatar from '../atoms/Avatar.vue'
import type { User } from '@/types/User/User'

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

// states
const isImageLoaded = ref(false)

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
const tooltipContent = computed(() => {
  if (isOnline.value) {
    return `<div class="text-success">online</div>`
  } else {
    return `<div class="text-danger">offline</div>`
  }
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
