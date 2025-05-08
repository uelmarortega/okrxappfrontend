<template>
  <div>
    <div class="border-b p-3 dark:border-b-gray-600">
      <label class="mb-1 text-gray-600 dark:text-black-400">Select Member</label>
      <SearchSelect ref="searchSelect" @selectedItem="handleSelectedItem" @clearItem="removeSelectedItem" />
    </div>

    <div v-if="currentUser" class="p-3">
      <label class="text-gray-600 dark:text-black-400">Select from {{ currentUser.profile.first_name }}'s Scoreboard</label>
      <BrainstormSelector ref="userBrainstorm" :okrxDisplayableId="huddle.huddle_id" :okrxDisplayableType="'huddle'"
        class="mt-4" :okrxDisplayType="OKrxDisplayType.User" :owner-id="currentUser.user_id" :form="form"
        :paginated="true" />
    </div>
    <div v-else class="p-3 text-muted text-center">
      <div class="p-2 border-dashed rounded bg-light dark:bg-black-800/50 dark:text-black-400">
        Please select a team member
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, type PropType, onMounted } from 'vue'

//common components`
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import BrainstormSelector from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/Create/components/PowerMoves/components/BrainStormSelector/index.vue'
//type
import type { User } from '@/types/User/User';
import type { Huddle } from '@/types/Huddle/Huddle';
//enum
import OKrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  user: {
    type: Object as PropType<User>,
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true

  }
})

// state
const searchSelect = ref<InstanceType<typeof SearchSelect>>()
const currentUser: any = ref(null)

function handleSelectedItem(data: any) {
  currentUser.value = data
}

function removeSelectedItem() {
  currentUser.value = null
}

onMounted(() => {
  if (props.user) {
    searchSelect.value?.select(props.user)
  }
})

</script>