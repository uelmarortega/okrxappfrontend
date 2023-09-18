<template>
  <div class="member-list flex items-center">
    <div v-for="win_win_user in winwinUsers" :key="win_win_user.user_id">
      <participant-item class="item" :winWinUser="win_win_user" />
    </div>
    <div class="text-gray-400" v-if="winwinUsers.length == 0">No Assigned Participamts</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

// stores
import { userStore } from '@/stores/user';

const props = defineProps({
  winWin: {
    type: Object,
    required: true
  },
  participantId: {
    type: Number,
    required: true
  }
})

const winwinUsers = computed((): any => {
  var items = []

  if (props.winWin.facilitator.user_id == props.participantId) {
    var leader = userStore().entries.find(
      (i: any) => i.user_id === props.participantId
    )

    items.push(leader)
  }

  if (props.winWin.user.user_id == props.participantId) {
    var member = userStore().entries.find(
      (i: any) => i.user_id === props.participantId
    )

    items.push(member)
  }

  return items
})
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
@/stores/one_on_one/one_on_one_user
