<template>
  <div>
    <ul class="member-list flex dark:text-black-400">
      <li v-for="member in visibleMembers" :key="member.user_id">
        <!-- @vue-ignore -->
        <Member class="item" :member="member" :moduleType="moduleType" />
      </li>
      <li v-if="members.length > max">
        <div class="mr-3 pt-2 text-xs text-muted whitespace-nowrap">
          + {{ members.length - max }} more
        </div>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// relative components
import Member from './components/Member.vue'

const props = defineProps({
  members: {
    type: Array,
    required: true
  },
  moduleType: {
    type: String,
  },
  max: {
    default: 5
  }
})

const visibleMembers = computed<any>(() => {
  var visibleMembers = []
  for (var i = 0; i < (props.members.length > props.max ? props.max : props.members.length); i++) {
    visibleMembers.push(props.members[i])
  }

  return visibleMembers
})
</script>
<style lang="scss" scoped>
.member-list {
  padding: 0 0 0 0.35rem;
  list-style: none;
  margin: 0px;

  .item {
    display: inline-block;

    &:first-child {
      margin-left: 0;
    }
  }
}
</style>
