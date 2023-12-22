<template>
    <Textarea
        v-model="form.mission_statement"
        :placeholder="'--'"
        class="p-1 custom-style"
        @change="submit"
      ></Textarea>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//type
import type { MissionStatement } from '@/types/Profile/MissionStatement'

//store
import { missionStatementStore } from '@/stores/mission_statement'
//atom-component
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'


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
const emits = defineEmits(['showSpinner', 'hideSpinner'])

const form =  ref<Form>(
  new Form({
    mission_statement_id:null,
    mission_statement: ''
  }))
  

function submit() {
    emits('showSpinner')
    missionStatementStore().patch(props.personalMissionStatement.mission_statement_id, form.value).then(() => {
      useToast().success('Personal mission has been updated successfully.',{position: 'top-right'})
      emits('hideSpinner')
    })
}
onMounted(async() => {
  if(props.personalMissionStatement){
    form.value.fill(props.personalMissionStatement)
  }
})


</script>