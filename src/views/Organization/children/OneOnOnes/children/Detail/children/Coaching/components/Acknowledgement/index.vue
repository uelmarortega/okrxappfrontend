<template>
  <div>
    <div class="mb-2">
      <div class="text-lg font-semibold dark:text-white">Acknowledgement</div>
    </div>

    <div class="content">
      <div class="flex flex-wrap">
        <div class="mb-3 w-full md:w-1/2 pr-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Leader</label>
          <!-- @vue-ignore -->
          <ParticipantItem :oneOnOneUser="leader" role="Leader" :form="form" :coachingLog="coachingLog"
            :session="session" class="mt-4" @updateSession="emits('updateSession')" :oneOnOne="oneOnOne" />
        </div>
        <div class="mb-3 w-full md:w-1/2 pr-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Team Member</label>
          <!-- @vue-ignore -->
          <ParticipantItem :oneOnOneUser="member" role="Member" :form="form" :coachingLog="coachingLog"
            :session="session" class="mt-4" @updateSession="emits('updateSession')" :oneOnOne="oneOnOne" />
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object
  },
  form: {
    type: Object,
    required: true
  },
  coachingLog: {
    type: Object
  }
})

const emits = defineEmits(['storeSession', 'updateSession'])
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)

const leader = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'leader'))
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))

</script>