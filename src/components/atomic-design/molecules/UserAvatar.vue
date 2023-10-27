<template>
  <div class="relative">
    <Avatar v-if="user && user.picture_url" :value="user.picture_url" />
    <div v-else class="flex items-center justify-center rounded-full bg-slate-50 border text-slate-950" :style="{
      width: `${props.size}px`,
      height: `${props.size}px`,
      fontSize: `${props.size / 2.5}px`,
    }">
      <span v-if="user && user.profile" class="font-semibold uppercase block">{{ user.profile?.initials }}</span>
    </div>

    <div :id="'active-indicator-' + user.profile?.user_id" v-if="isShowOnlineIndicator" class="active-indicator"
      :class="'active-indicator-' + size">
      <div :class="isOnline ? 'bg-success' : 'bg-danger'"></div>
    </div>

    <!-- birthday indicator -->
    <div :id="'birthday-indicator-' + user.profile?.user_id" v-if="isBirthdayToday" class="birthday-indicator text-danger">
      <Fa :icon="['fas', 'cake-candles']" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { isSameDay } from 'date-fns';

// common components
import { computed, type PropType } from 'vue';
import Avatar from '../atoms/Avatar.vue';
import type { User } from '@/types/User/User';

// stores
import { organizationUserPresenceStore } from '@/stores/organization/organization_user_presence';

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  },
  size: {
    type: Number,
    default: 32,
  },
  isShowOnlineIndicator: {
    type: Boolean,
    default: false
  }
})

// computed
const isOnline = computed(() => organizationUserPresenceStore().onlineUsers.find(i => i.user_id == props.user.user_id) != null)
const isBirthdayToday = computed(() => {
  if (props.user?.profile?.birth_day && props.user?.profile?.birth_month) {
    var birth_date = new Date()
    birth_date.setDate(parseInt(props.user.profile?.birth_day))
    birth_date.setMonth(parseInt(props.user.profile?.birth_month) - 1)

    return isSameDay(birth_date, new Date())
  }
})
</script>
