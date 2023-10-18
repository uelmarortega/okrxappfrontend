<template>
      <div
        v-for="(goal, index) in goals"
        :key="index"
        class="goals-list flex w-1/2 mb-1"
      >
        <div class="flex">
          <div class="flex items-center" >
            <Fa :icon="['fal', 'check']" class="text-primary mr-2" />
            <p class="mb-0 text-sm" @click="editGoalItem(goal)" v-if="!editedGoal || editGoalId !== goal.id">
              {{ goal.mission_statement }}
            </p>
            <Fa
              :icon="['fal', 'xmark']"
              class="ml-2 text-danger remove-btn"
              @click="remove(goal.id)"
              v-if="!editedGoal"
            />
          </div>
          <EditGoal v-if="editedGoal" :personal_mission_statement="goal" @submitted-goal="submitEditGoal" :id="editGoalId"/>
        </div>
      </div>

</template>
<script setup lnag="ts">
//npm
import { ref } from 'vue';
import Swal from 'sweetalert2';

//common related
import EditGoal from './EditGoal.vue';


defineProps({
  goals:{
    type:Object,
    required:true
  }
})
const emits = defineEmits(['showSpinner', 'removeGoal'])
const editGoalId = ref(null)

function editGoalItem(goal) {
  editedGoal.value = true
  editGoalId.value = goal.id
}

function remove(id){
  Swal.fire({
        title: `Remove Goal`,
        text: "Are you sure to remove this goal?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: '#df4740',
        cancelButtonColor: '#e8e8e8',
        confirmButtonText: 'Confirm',
        cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
        customClass: {
            actions: 'my-actions',
            cancelButton: 'order-1 right-gap',
            confirmButton: 'order-2',
        }
  }).then((result) => {
    if(result.isConfirmed){
        emits('removeGoal',id)
    }
  })
}

function submitEditGoal(value){
  editedGoal.value = false
  editGoalId.value = null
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

.my-actions { margin-right: 25px; }
.order-1 { order: 1; }
.order-2 { order: 2; }
</style>
