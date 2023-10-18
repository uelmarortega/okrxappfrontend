<template>
    <div class="flex relative" v-if="personal_mission_statement.id === id">
        <Input
        v-model="form.mission_statement"
        type="text"
        class="h-[30px] w-[480px] custom-style text-[14px]"
        />
        <button
            type="button"
            class="text-white bg-blue-700 hover:bg-blue-800 font-medium text-sm px-2 py-[3px] mt-[3px] absolute right-1 rounded-sm"
            @click="submit"
        >
            Save
        </button>
    </div>
   
</template>
<script setup lang="ts">
//npm
import { onMounted, ref } from 'vue';

//atom component
import Input from '@/components/atomic-design/atoms/Input.vue';


const props = defineProps({
    personal_mission_statement:{
        type:Object,
        required:true
    },
    id:{
        type:Number,
        required:true
    }
})

const emits= defineEmits(['submittedGoal'])

const form = ref<Form>(new Form({
  mission_statement: '',
  mission_statement_id:'',
  user_id:''
}))

function submit(){
    console.log('submit')
    emits('submittedGoal', true)
}

onMounted(() =>{
    form.value.fill(props.personal_mission_statement)
})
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