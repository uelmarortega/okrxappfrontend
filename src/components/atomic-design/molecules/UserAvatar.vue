<template>
  <div class="relative">
    <Avatar @imageLoaded="isImageLoaded = true" :style="{
      width: `${props.size}px`,
      height: `${props.size}px`,
    }" v-if="user" v-show="user.profile?.avatar && isImageLoaded" :value="user?.profile?.avatar" />
    <div v-if="!(user && user.profile?.avatar && isImageLoaded)"
      class="flex rounded-full bg-slate-50 border text-slate-950 dark:bg-black-600 dark:text-white dark:border-gray-600" :style="{
        width: `${props.size}px`,
        height: `${props.size}px`,
        fontSize: `${props.size / 2.5}px`
      }">
      <div v-if="user.profile" class="absolute-center font-semibold uppercase">
        <span v-if="!user.is_dummy">
          {{ user.profile?.initials }}
        </span>
        <Fa v-else :icon="['fas', 'user-magnifying-glass']" />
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
    <div :id="'birthday-indicator-' + user.profile?.user_id" v-if="isBirthdaythisWeek"
      v-tippy="{ content: formattedBirthDate, placement: 'bottom' }" class="birthday-indicator text-danger">
      <Fa :icon="['fas', 'cake-candles']" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { isSameWeek, format } from 'date-fns'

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

const birthDate = computed(() => {
  if (props.user?.profile?.birth_day && props.user?.profile?.birth_month) {
    return new Date(
      new Date().getFullYear(),
      parseInt(props.user.profile?.birth_month) - 1,
      parseInt(props.user.profile?.birth_day)
    )
  }

  return null
})

const formattedBirthDate = computed(() => {
  if (birthDate.value == null) return ''
  return format(birthDate.value, 'MMM dd, yyyy')
})
const isBirthdaythisWeek = computed(() => {
  if (birthDate.value == null) return false
  return isSameWeek(birthDate.value, new Date())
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
