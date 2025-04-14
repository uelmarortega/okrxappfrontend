<template>
  <div class="flex relative w-[570px] " v-if="goal.user_personal_goal_id === id">
    <Input
      v-model="form.goal"
      type="text"
      class="h-[30px] custom-style text-[14px]"
      @enter="submit"
    />
    <button
      type="button"
      class="text-white bg-blue-700 hover:bg-blue-800 font-medium text-sm px-2 py-[4px] mt-1 absolute right-1 rounded-sm"
      @click="submit"
    >
      Save
    </button>
  </div>
</template>
<script setup lang="ts">
//npm
import { onMounted, ref, type PropType} from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//atom component
import Input from '@/components/atomic-design/atoms/Input.vue'

//type
import type { PersonalGoal } from '@/types/Profile/PersonalGoal';

//store
import { userPersonalGoal } from '@/stores/user_personal_goal'

const props = defineProps({
  goal: {
    type: Object as PropType<PersonalGoal>,
    required: true
  },
  id: {
    type: Number,
    required: true
  }
})

const emits = defineEmits(['submittedGoal','onLoadClick'])

const form = ref<Form>(
  new Form({
    goal: ''
  })
)



function submit() {
  emits('onLoadClick', true)
  userPersonalGoal().patch(props.goal.user_personal_goal_id, form.value).then(() =>  
   {emits('submittedGoal', false)
   useToast().success('Personal goal has been updated successfully.',{position: 'top-right'})
  })

}

onMounted(() => {
  form.value.fill(props.goal)
})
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
