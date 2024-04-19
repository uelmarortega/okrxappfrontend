<template>
  <div>
    <div class="border-b p-3">
      <label class="mb-1 text-gray-600">Select Member</label>
      <SearchSelect ref="searchSelect" @selectedItem="handleSelectedItem" @clearItem="removeSelectedItem" />
    </div>

    <div v-if="currentUser" class="p-3">
      <label class="text-gray-600">Select from {{ currentUser.profile.first_name }}'s Scoreboard</label>
      <BrainstormSelector ref="userBrainstorm" :okrxable-id="currentUser.user_id" okrxable-type="user" class="mt-4"
        :form="form" :paginated="true"/>
    </div>
    <div v-else class="p-3 text-muted text-center">
      <div class="p-2 border-dashed rounded bg-light">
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
import BrainstormSelector from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/Create/components/PowerMoves/components/BrainstormSelector/index.vue'
import type { User } from '@/types/User/User';

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  user: {
    type: Object as PropType<User>,
  },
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