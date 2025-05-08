<template>
  <div>
    <div class="p-4 border-t dark:border-t-gray-600">
      <div class="text-gray-700 font-semibold pb-3 flex items-center dark:text-black-400">
        Observers
        <CreateObserver :oneOnOne="oneOnOne" :oneOnOneUsers="oneOnOneUsers" />
      </div>

      <div v-if="observers.length > 0">
        <div
          v-for="observer in observers"
          :key="observer.one_on_one_user_id"
          :oneOnOneUser="observer"
          class="inline-block mr-3"
        >
          <ObserverItem :oneOnOneUser="observer" />
        </div>
      </div>
      <div v-else class="text-gray-500 dark:text-black-400">No Observers</div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// relative components
import ObserverItem from './components/ObserverItem.vue'
import CreateObserver from './components/CreateObserver.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// computed
const oneOnOneUsers = computed<OneOnOneUser[]>(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const observers = computed<OneOnOneUser[]>(() =>
  oneOnOneUsers.value.filter((entry: OneOnOneUser) => entry.role === OneOnOneUserRole.Observer)
)
</script>
