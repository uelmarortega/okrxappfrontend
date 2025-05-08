<template>
  <div  class="mb-[80px]">
    <div>
      <div class="flex items-center relative">
        <label class="text-gray-800 dark:text-white" style="font-size: 15px"> Personal Goals </label>
        <div class="ml-2 flex" v-if="showSpinner">
          <spinner /> <span class="text-sm ml-[1px] dark:text-black-400">Updating ...</span>
        </div>
      </div>
      <div class="flex flex-col mt-3" style="gap: 0.5rem">
        <GoalLists @show-spinner="receiveSpinnerValue" :goals="goals" @removeGoal="removeGoal" />
      </div>
    </div>
    <AddGoal @submit-add-goal="receiveSpinnerValue" :userId="current_member?.user_id" />
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted, computed } from 'vue'
import { Spinner } from 'flowbite-vue'

//related component
import GoalLists from './components/GoalList.vue'
import AddGoal from './components/AddGoal.vue'

//type
import type { User } from '@/types/User/User'

//store
import { userPersonalGoal } from '@/stores/user_personal_goal'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const showSpinner = ref(false)

const goals = computed(() =>{
  return props.current_member.user_personal_goals ?
  userPersonalGoal().entries.filter((i) =>{
    if(i.user_id == props.current_member.user_id){
      return i
    }
  }) : []
  }
)

function receiveSpinnerValue(value: any) {
 showSpinner.value = value
}

function removeGoal(value: any) {
  let index = goals.value.findIndex((z) => z.id === value)
  goals.value.splice(index, 1)
}

onMounted(() => {
  userPersonalGoal().merge(props.current_member?.user_personal_goals)
})
</script>

<style lang="scss" scoped>
.goals-list {
  .remove-btn {
    cursor: pointer;
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}

.editing .view {
  display: none;
}

.editing .edit {
  display: block;
}

.edit {
  display: none;
}

.canceled {
  display: none !important;
}
</style>
