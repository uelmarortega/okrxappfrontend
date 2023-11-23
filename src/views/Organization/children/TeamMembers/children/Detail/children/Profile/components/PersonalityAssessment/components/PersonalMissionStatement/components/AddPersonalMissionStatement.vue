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
import { ref } from 'vue';
//atom-component
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

//store
import { missionStatementStore } from '@/stores/mission_statement'

const props = defineProps({
  userId: {
    type: Number,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    mission_statement: '',
    user_id: null
})) 

const emits = defineEmits(['showSpinner', 'hideSpinner'])

  
function submit() {
    emits('showSpinner')
    form.value.user_id = props.userId
    missionStatementStore().post(form.value).then(() => {
      console.log('Personal mission statement has been added')
    })
    emits('hideSpinner')
}
</script>