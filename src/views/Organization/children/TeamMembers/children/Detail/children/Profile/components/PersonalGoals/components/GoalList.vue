<template>
  <div v-for="(goal, index) in goals" :key="index" class="goals-list flex mb-1">
    <div class="flex w-full">
      <div class="flex items-center">
        <Fa :icon="['fal', 'check']" class="text-primary mr-2 dark:text-white" />
        <p
          class="mb-0 text-sm dark:text-black-400"
          @click="editGoalItem(goal)"
          v-if="!editedGoal || editGoalId !== goal.user_personal_goal_id"
        >
          {{ goal.goal }}
        </p>
        <Fa
          :icon="['fal', 'xmark']"
          class="ml-2 text-danger remove-btn"
          @click="remove(goal.user_personal_goal_id)"
          v-if="!editedGoal"
        />
      </div>
      <EditGoal
        v-if="editedGoal"
        :goal="goal"
        @submitted-goal="submitEditGoal"
        @on-load-click="setSpinnerTrue"
        :id="editGoalId!"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref} from 'vue'
import Swal from 'sweetalert2'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//common related
import EditGoal from './EditGoal.vue'

//store
import { userPersonalGoal } from '@/stores/user_personal_goal'

defineProps({
  goals: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['showSpinner', 'removeGoal'])
const editGoalId = ref(null)

function editGoalItem(goal:any) {
  editedGoal.value = true
  editGoalId.value = goal.user_personal_goal_id
}

function remove(id:number) {
  Swal.fire({
    title: `Remove Goal`,
    text: 'Are you sure to remove this goal?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#df4740',
    cancelButtonColor: '#e8e8e8',
    confirmButtonText: 'Confirm',
    cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
    customClass: {
      actions: 'my-actions',
      cancelButton: 'order-1 right-gap',
      confirmButton: 'order-2'
    }
  }).then((result) => {
    if (result.isConfirmed) {
      userPersonalGoal().delete(id).then(() => {
        useToast().success('Goal has been deleted successfully.',{position: 'top-right'})
      })
    }
  })
}

function submitEditGoal(value:any) {
  editedGoal.value = false
  editGoalId.value = null
  emits('showSpinner', value)
}

function setSpinnerTrue(value:any){
  emits('showSpinner', value)
}

const editedGoal = ref(false)
</script>

<style lang="scss">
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

.my-actions {
  margin-right: 25px;
}
.order-1 {
  order: 1;
}
.order-2 {
  order: 2;
}
</style>
