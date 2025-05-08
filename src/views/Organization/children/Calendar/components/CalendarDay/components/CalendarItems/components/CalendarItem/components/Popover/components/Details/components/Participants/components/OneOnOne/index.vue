<template>
  <div>
    <div class="mb-3" v-if="leader">
      <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
        Leader
      </div>
      <OneOnOneUser :oneOnOneUser="leader" />
    </div>
    <div v-if="member" class="mb-3">
      <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
        Member
      </div>
      <OneOnOneUser :oneOnOneUser="member" />
    </div>

    <!-- oneOnOne observers -->
    <div class="text-sm text-gray-500 mb-2 dark:text-black-400">
      <span class="text-primary font-semibold dark:text-white">{{ oneOnOneObservers.length }}</span> Observers
    </div>
    <MemberListView :members="oneOnOneObservers" moduleType="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// relative components
import OneOnOneUser from './components/OneOnOneUser.vue'
import MemberListView from '@/components/atomic-design/molecules/MemberListView/index.vue'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})

// computed
const oneOnOneUsers = computed(() => oneOnOneUserStore().entries.filter(i => i.one_on_one_id === props.schedule.scheduleable_id))
const leader = computed(() => oneOnOneUsers.value.find(i => i.role === OneOnOneUserRole.Leader))
const member = computed(() => oneOnOneUsers.value.find(i => i.role === OneOnOneUserRole.Member))
const oneOnOneObservers = computed(() => oneOnOneUserStore().entries.filter(i => i.one_on_one_id === props.schedule.scheduleable_id && i.role === 'observer'))
</script>