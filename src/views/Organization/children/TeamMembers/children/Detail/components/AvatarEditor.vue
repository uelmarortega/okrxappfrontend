<template>
  <div class="flex justify-center relative p-10">
    <UserAvatar v-if="user" :size="125" :user="user"  class="w-[125px] h-[125px]"/>
  </div>
</template>
<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import type { PropType } from 'vue'

//props
defineProps({
  user: Object as PropType<any>
})
</script>
