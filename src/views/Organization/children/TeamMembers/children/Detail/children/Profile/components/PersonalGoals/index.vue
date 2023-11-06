<template>
  <div>
    <div class="mb-[80px]">
      <div class="flex items-center relative">
        <label class="text-gray-800" style="font-size: 15px"> Personal Goals </label>
        <div class="ml-2 flex" v-if="showSpinner">
          <spinner /> <span class="text-sm ml-[1px]">Updating ...</span>
        </div>
      </div>
      <div class="flex flex-col mt-3" style="gap: 0.5rem">
        <GoalLists @show-spinner="receiveSpinnerValue" :goals="goals" @removeGoal="removeGoal" />
      </div>
    </div>
    <div class="flex flex-col mt-3" style="gap: 0.5rem">
      <GoalLists @show-spinner="receiveSpinnerValue" :goals="goals" @removeGoal="removeGoal" />
    </div>
    <AddGoal @submit-add-goal="receiveSpinnerValue" />
  </div>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue'
import { Spinner } from 'flowbite-vue'

//related component
import GoalLists from './components/GoalList.vue'
import AddGoal from './components/AddGoal.vue'

const showSpinner = ref(false)

const goals = ref([{ mission_statement_id: 1, mission_statement: 'hello', user_id: 1, id: 0 }])

function receiveSpinnerValue(value: any) {
  if (value.value !== undefined) {
    goals.value.push({ id: goals.value.length, ...value.value })
    showSpinner.value = value
  } else {
    showSpinner.value = value
  }
  setTimeout(() => (showSpinner.value = false), 2000)
}

function removeGoal(value: any) {
  let index = goals.value.findIndex((z) => z.id === value)
  goals.value.splice(index, 1)
}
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
