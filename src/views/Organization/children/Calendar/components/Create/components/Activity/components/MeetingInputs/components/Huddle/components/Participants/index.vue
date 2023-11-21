<template>
  <div class="mb-2">
    <div class="mb-2">
      <Participant :participants="participants" :participant="huddle_user" v-for="huddle_user in huddleUsers"
        :key="huddle_user.user.user_id" />
    </div>
    <Button type="button" @click="add" v-if="isAdding == false" outline color="light"
      class="border rounded-[50px] bg-slate-50 hover:bg-slate-100 !px-3">
      <Fa :icon="['fal', 'user-plus']" class="text-gray-600 mr-2" />Add Participant
    </Button>

    <UserSearchSelect v-if="isAdding" :label="'Participant'" ref="searchSelect" :selected-user-ids="selectedUserIds"
      @selected-item="handleSelected" useSlot>
      <template v-slot:default="item">
        <div class="mr-1">
          <UserAvatar class="rounded-full" :size="32" :user="item" />
        </div>
        <div class="cursor-pointer pl-0">
          {{ item.profile.full_name }}
        </div>
      </template>
    </UserSearchSelect>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

//common components
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

//relative components
import Participant from './components/Participant.vue'

const isAdding = ref(false)
const searchSelect: any = ref(null)
const selectedUserIds = ref<number[]>([])
const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

const huddleUsers = computed(() => {
  return props.participants.users
})

function add() {
  isAdding.value = true
  // setTimeout(() => {
  //   //focus here
  // }, 100)
}

function handleSelected(item: any) {
  props.participants.users.push({
    user: item,
    role: 'member'
  })

  nextTick(() => {
    //clear search result
    searchSelect.value.clear()
  })

  selectedUserIds.value.push(item.user_id)
  console.log("selected:::", selectedUserIds.value)
}
</script>
