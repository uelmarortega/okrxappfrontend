<template>
  <div class="flex">
    <div class="text-sm text-muted timestamp pt-2">{{ time }}</div>

    <div class="flex items-center">
      <div class="mr-2">
        <UserAvatar :user="causer" />
      </div>
      <div>
        <span>{{ causer?.profile.full_name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import { isSameDay, isYesterday, format, isSameYear } from 'date-fns';

// enums
import Model from '@/enum/modules/Model';

// stores
import { authStore } from '@/stores/auth'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';


const time = computed(() => {
  var dateTime = new Date; // props activity created at
  return format(dateTime, 'h:mma');
})

const causer = computed(() => authStore().user)


</script>

<style lang="scss" scoped>
.timestamp {
  min-width: 55px;
}
</style>