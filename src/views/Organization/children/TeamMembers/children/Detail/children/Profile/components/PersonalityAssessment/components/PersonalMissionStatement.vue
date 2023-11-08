<template>
  <div class="flex flex-col relative text-sm">
    <label class="text-gray-600 mb-3">Personal Mission Statement</label>
    <div class="flex flex-row">
      <div class="flex relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <Textarea
        v-model="form.mission_statement"
        :placeholder="'--'"
        class="p-1 custom-style"
        @change="submit"
      ></Textarea>
      
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

//atom-component
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

//type
import type { MissionStatement } from '@/types/Profile/MissionStatement'

//store
import { missionStatementStore } from '@/stores/mission_statement'

const props = defineProps({
  personalMissionStatement: {
    type: Object as PropType<MissionStatement>,
    default: null
  },
  userId: {
    type: Number,
    default: null
  }
})

const form = props.personalMissionStatement ? 
  ref<Form>(
  new Form({
    mission_statement_id:null,
    mission_statement: ''
  })) :
  ref<Form>(
  new Form({
    mission_statement: '',
    user_id: null
  })) 

function submit() {
  console.log(props.personalMissionStatement)
  if(props.personalMissionStatement){
    missionStatementStore().patch(props.personalMissionStatement.mission_statement_id, form.value).then(() => {
      console.log('Personal mission has been updated successfully.')
    })
  }else{
    form.value.user_id = props.userId
    missionStatementStore().post(form.value).then(() => {
      console.log('Personal mission statement has been added')
    })
  }
}
onMounted(async() => {
  if(props.personalMissionStatement){
    form.value.fill(props.personalMissionStatement)
  }
})
</script>
<style scoped>
.custom-style {
  background-color: transparent;
  border: none;
  border-radius: 5px;
}
.custom-style:hover {
  background-color: ghostwhite;
}
.custom-style:focus {
  border-color: #007bff; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>
