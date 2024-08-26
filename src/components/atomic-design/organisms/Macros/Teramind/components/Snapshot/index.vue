<template>
  <div>
    <div class="flex">
      <div>
        <div class="text-md font-semibold mb-3">Snapshot Activity</div>
      </div>
    </div>

    <Snapshot :actionableData="actionableData" :form="form" :activities="activities"
      :perDayProductivities="perDayProductivities" :user="user" :isLoading="isLoading"
      v-if="perDayProductivities.length !== 0" />
    <div v-else-if="perDayProductivities.length === 0 && !isLoaded"
      class="text-gray-500 pt-4 flex items-center justify-center">
      <div class="mx-auto p-4">
        No results found
      </div>
    </div>
    <div v-else-if="isLoaded" class="animate-pulse p-3 mx-auto flex items-center justify-center">
      <div class="mx-auto p-4">
        Initializing Snapshots...
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch } from 'vue'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { productivityStore } from '@/stores/teramind/productivity'
import { userStore } from '@/stores/user'

// enums
import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// relative components
import Snapshot from './components/List/index.vue'

type ActionableData = OneOnOne | WinWinReport

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean
  }
})

const perDayProductivities = ref([])

const oneOnOneUsers = computed<OneOnOneUser[]>(() => {
  if (props.actionableType === Model.OneOnOne) {
    // 1:1
    return oneOnOneUserStore().entries.filter(
      (entry: OneOnOneUser) => entry.one_on_one_id === props.actionableData?.one_on_one_id
    );
  }
  return []; // Fallback if actionableType is not OneOnOne
});


const member = computed(() => oneOnOneUsers.value?.find((entry: any) => entry.role === 'member'))
const user = computed(() => {
  // 1:1
  if (props.actionableType === Model.OneOnOne) {
    // @ts-ignore
    return userStore().entries.find((i: any) => i.user_id == member?.value.user_id)
  } else {
    // win:win
    // @ts-ignore
    return userStore().entries.find((i: any) => i.user_id == props.actionableData?.user_id)
  }
}
)

const isLoaded = ref(false)

function fetchPerDayProductivity() {
  isLoaded.value = true
  productivityStore().fetchUserDayProductivities({ ...props.form }).then((data: any) => {
    perDayProductivities.value = data
    isLoaded.value = false
  })
}

watch(() => props.activities, () => {
  fetchPerDayProductivity()
}, { immediate: true })
</script>