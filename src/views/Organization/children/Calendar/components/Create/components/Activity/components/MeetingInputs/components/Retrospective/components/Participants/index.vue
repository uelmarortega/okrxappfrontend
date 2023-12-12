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

    <SearchSelect v-if="isAdding" ref="searchSelect" label="Participant" @selectedItem="handleSelected"
      :exclude-user-ids="participants.users.map((participant: any) => participant.user.user_id)" />


  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

//common components
import UserSearchSelect from '@/components/atomic-design/molecules/UserSearchSelect/index.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'

//relative components
import Participant from './components/Participant.vue'

const isAdding = ref(false)
const searchSelect: any = ref(null)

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
  setTimeout(() => {
    //focus here
  }, 100)
}

function handleSelected(item: any) {
  props.participants.users.push({
    user: item,
    role: 'contributor'
  })

  nextTick(() => {
    //clear search result
    searchSelect.value.clear()
  })
}
</script>
