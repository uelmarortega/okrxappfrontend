<template>
    <div class="flex items-center relative w-[590px] mt-3">
        <Fa :icon="['fal', 'check']" class="text-primary mr-2" />
       <Input
        v-model="mission_statement"
        type="text"
        placeholder="Type your goal"
        class="h-[30px]  custom-style text-[14px] px-2"
        @keypress.enter.prevent="addGoal()"
        />
        <button
            type="button"
            class="text-white bg-blue-700 hover:bg-blue-800 font-medium text-sm px-2 py-[3px] mt-[1px] right-1 absolute rounded-[4px]"
            v-if="goalInput"
            @click="addGoal()"
        >
            <Fa :icon="['fal', 'plus']" class="text-white mr-2" />Add Goal
        </button>
    </div>
     

</template>
<script setup lang="ts">
//npm
import {ref, watch} from 'vue'
//atom component
import Input from '@/components/atomic-design/atoms/Input.vue';

const form = ref<Form>(new Form({
  mission_statement: '',
  user_id:1
}))

const mission_statement = ref('')

const goalInput = ref(false)

const emits = defineEmits(['submitAddGoal'])


watch(mission_statement, (newValue) => {
    goalInput.value = newValue.length > 0
})

function addGoal(){
    if(goalInput.value){
       form.value.mission_statement = mission_statement.value
       emits('submitAddGoal', {value:form.value, submit:true})
    }
    mission_statement.value = ''
}

</script>
<style scoped>
.custom-style{
  background-color: transparent;
  border-radius: 4px;
}
.custom-style:focus{
  border-color: #007bff; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>