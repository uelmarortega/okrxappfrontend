<template>
  <div class="border bg-white w-full rounded p-2 pl-3 mb-2" v-for="(item, index) in items" :key="index">
    <div class="flex items-center">
      <div class="h-[42px]">
        <div class="">
          <div class=" w-full flex items-center">
            <div class="font-medium grow text-ellipsis whitespace-nowrap">
              {{ item.name }}
            </div>
          </div>
        </div>
        <div class="">
          <div class="grow text-slate-400 text-[.7rem] relative">
            <div class="flex items-center">
              <HuddleMembers :huddle="item" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue';

//type
import type { User } from '@/types/User/User';

// store
import { huddleStore } from '@/stores/huddle/huddle'

// relative components
import HuddleMembers from './components/HuddleMembers.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const emits = defineEmits(['huddleCount', 'isLoading'])
const items: any = ref([])
const isLoading = ref(false)

const fetch = () => {
  isLoading.value = true
  huddleStore().get({
    params: {
      user_id: props.current_member.user_id, eager_loads: [
        'huddleUsers.user.profile',
        'huddleUsers.user.birdProfile',
        'huddleUsers.user.loveLanguage',
        'huddleUsers.user.latestUserLeave',
        'videoRoom',
        'todaysSession.stopwatch',
        'latestSession.stopwatch',
        'schedule',
        'department'
      ],
      eager_load_counts: [
        'unreadChats'
      ],
    }
  }).then((data) => {
    items.value = data.data
    isLoading.value = false
    emits('huddleCount', items.value.length)
  })
}

onMounted(() => {
  fetch()
  emits('isLoading', isLoading.value)
})

</script>