<template>
  <div class="member-list flex items-center">
    <div v-for="one_on_one_user in oneOnOneUsers" :key="one_on_one_user.one_on_one_user_id">
      <participant-item :role="role" class="item" :oneOnOneUser="one_on_one_user" />
    </div>
    <div class="text-gray-400" v-if="oneOnOneUsers.length == 0">No Assigned Participamts</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

const props = defineProps({
  oneOnOne: {
    type: Object,
    required: true
  },
  role: {
    type: String,
    required: true
  }
})

const oneOnOneUsers = computed((): any => {
  var items = []

  if (props.role == 'leader') {
    var leader = oneOnOneUserStore().entries.find(
      (i: any) => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role == 'leader'
    )

    items.push(leader)
  }

  if (props.role == 'member') {
    var member = oneOnOneUserStore().entries.find(
      (i: any) => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role == 'member'
    )
    items.push(member)
  }

  if (props.role == 'observer') {
    var observers = oneOnOneUserStore().entries.filter(
      (i: any) => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role == 'observer'
    )

    if (observers.length > 0) {
      items.push(observers[0])
    }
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
