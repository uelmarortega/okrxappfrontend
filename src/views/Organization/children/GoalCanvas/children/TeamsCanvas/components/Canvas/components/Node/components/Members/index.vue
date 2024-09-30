<template>
  <div>
    <ul class="member-list flex">
      <li v-for="(member, index) in teamMembers" :key="member.user_id">
        <member class="item" :class="[clickable ? 'cursor-pointer' : '']" :member="member"
          :last="index === teamMembers.length - 1" v-on="clickable ? { click: () => selectTeamMember(member) } : {}"
          :isSelected="clickable && selectedHuddleUser && (selectedHuddleUser.user_id === member.user_id)" />
      </li>
      <li v-if="huddleUsersCount > max">
        <div class="pl-3 pt-2 text-xs text-gray-500"> + {{ huddleUsersCount - max }} more
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// npm
import { type PropType } from 'vue';

// local components
import Member from './components/Member.vue'

// type
import type { HuddleUser } from '@/types/Huddle/HuddleUser';

defineProps({
  teamMembers: {
    type: Array as PropType<HuddleUser[]>,
    required: true
  },
  max: {
    type: Number,
    default: 5
  },
  huddleUsersCount: {
    type: Number,
    default: 0
  },
  clickable: {
    type: Boolean,
    default: false
  },
  selectedHuddleUser: {
    type: Object as PropType<HuddleUser | null>
  }
})

const emits = defineEmits(['selectedTeamMember'])

function selectTeamMember(huddleUser: HuddleUser) {
  emits('selectedTeamMember', huddleUser)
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