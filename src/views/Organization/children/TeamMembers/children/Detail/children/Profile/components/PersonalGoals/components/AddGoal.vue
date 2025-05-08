<template>
  <div class="flex items-center relative w-[590px] mt-3">
    <Fa :icon="['fal', 'check']" class="text-primary mr-2 dark:text-white" />
    <Input
      v-model="goal"
      type="text"
      placeholder="Type your goal"
      class="h-[30px] custom-style text-[14px] px-2"
      @enter="addGoal"
    />
    <button
      type="button"
      class="text-white bg-blue-700 hover:bg-blue-800 font-medium text-sm px-2 py-[3px] mt-[1px] right-1 absolute rounded-[4px]"
      v-if="goalInput"
      @click="addGoal"
    >
      <Fa :icon="['fal', 'plus']" class="text-white mr-2" />Add Goal
    </button>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, watch } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//atom component
import Input from '@/components/atomic-design/atoms/Input.vue'
//store
import { userPersonalGoal } from '@/stores/user_personal_goal';

const props = defineProps({
  userId:{
    type:Number,
    required:true
  }
})

const form = ref<Form>(
  new Form({
    goal: '',
    user_id: null
  })
)

const goal = ref('')

const goalInput = ref(false)

const emits = defineEmits(['submitAddGoal'])

watch(goal, (newValue) => {
  goalInput.value = newValue.length > 0
})

function addGoal() {
  if (goalInput.value) {
  emits('submitAddGoal', true)
   form.value.goal = goal.value
   form.value.user_id = props.userId
    userPersonalGoal().post(form.value).then(() => {
     emits('submitAddGoal', false)
      goal.value = ''
      useToast().success('Goal has been added successfully.',{position: 'top-right'})
   })
  }
}
</script>
<style scoped>
.custom-style {
  background-color: transparent;
  border-radius: 4px;
}
.custom-style:focus {
  border-color: #4D11F6; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>
