<template>
  <div>
    <ul class="member-list flex">
      <li v-for="member in visibleMembers" :key="member.user_id">
        <member class="item" :member="member" />
      </li>
      <li v-if="visibleMembers.length < huddle.huddle_users_count">
        <div class="pl-3 pt-2 text-xs text-gray-500"> + {{ huddle.huddle_users_count - visibleMembers.length }} more
        </div>
      </li>
    </ul>
  </div>
</template>
<script>
// local components
import Member from './components/Member'

export default {
  props: {
    huddle: {
      type: Object,
      required: true
    },
  },
  components: {
    Member
  },
  computed:
  {
    visibleMembers() {
      return this.huddle.limited_huddle_users
    }
  },
}
</script>

<style lang="scss" scoped>
.member-list {
  padding: 0px;
  list-style: none;
  margin: 0px;

  .item {
    display: inline-block;
    margin: 0 -10px;

    &:first-child {
      margin-left: 0;
    }
  }
}
</style>