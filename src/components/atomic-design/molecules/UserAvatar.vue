<template>
  <Avatar v-if="user && user.picture_url" :value="user.picture_url"/>
  <div
    v-else
    class="flex items-center justify-center rounded-full bg-slate-50 border text-slate-950"
    :style="{
      width: `${props.size}px`,
      height: `${props.size}px`,
      fontSize: `${props.size / 2.5}px`,
    }"
  >
    <span v-if="user && user.profile" class="font-semibold uppercase">{{ user.profile?.initials }}</span>
  </div>
</template>

<script setup lang="ts">
// common components
import type { PropType } from 'vue';
import Avatar from '../atoms/Avatar.vue';
import type { User } from '@/types/User/User';

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  },
  size: {
    type: Number,
    default: 32,
  },
})

// computed
// const isOnline
</script>
