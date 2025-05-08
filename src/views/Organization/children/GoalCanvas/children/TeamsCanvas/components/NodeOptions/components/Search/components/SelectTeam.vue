<template>
  <div class="flex">
    <div class="relative">
      <UserAvatar :user="user" :size="32" v-if="user"/>
      <div v-tippy="'Leader'"
          v-if="huddleUser.role === 'leader'"
          class="absolute w-5 h-5 bg-white shadow-md rounded-full top-[-7px] left-[-7px] border z-50">
          <Fa :icon="['fal', 'flag']" class="text-success text-[10px] absolute-center dark:text-black-400"/>
        </div>
    </div>
    <div class="ml-3 dark:text-white">
      {{ huddle.team_name }}
      <div class="flex">
        <span class="text-xs text-gray-600 dark:text-black-400 mr-4" v-if="members.length > 0">members({{members.length}})</span>
        <span class="text-xs text-gray-600 dark:text-black-400" v-if="observers.length > 0">observers({{observers.length}})</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import {computed, type PropType} from 'vue'
//types
import type { Huddle } from '@/types/Huddle/Huddle'
import type { HuddleUser } from '@/types/Huddle/HuddleUser';
//store
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { userStore } from '@/stores/user';
//common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})



const members = computed(() => {
  return huddleUserStore().entries.filter((entry: HuddleUser) => entry.huddle_id === props.huddle.huddle_id && entry.role !== 'observer')
})
const observers = computed(() => {
  return huddleUserStore().entries.filter((entry: HuddleUser) => entry.huddle_id === props.huddle.huddle_id && entry.role === 'observer')
})

const huddleUser = computed(() => {
  return members.value[0]
})


// computed
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == huddleUser.value.user_id)
)

</script>