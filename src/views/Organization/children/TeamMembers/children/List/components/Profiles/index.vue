<template>
  <div class="member-list flex items-center">
    <div>
      <UserItem class="item" :profile="member" showOnlineIndicator size="40" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// relative components
import UserItem from './components/UserItem.vue'

// stores
import { userStore } from '@/stores/user'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const member: any = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.user.user_id)
)
</script>

<style lang="scss" scoped>
.member-list {
  .item {
    margin: 0 -10px;
    &:first-child {
      margin-left: 0;
    }
  }
}
</style>
