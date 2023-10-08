<template>
    <div class="flex flex-col position-relative text-sm">
        <label class="text-gray-600 mb-3">Personal Mission Statement</label>
        <div class="flex flex-row">
          <div class="flex relative" v-if="form.busy">
            <spinner class="absolute left-[-21px]"/>
          </div>
            <Textarea v-model="form.mission_statement" :placeholder="'--'"  class="p-1 custom-style" @change="submit"></Textarea>
        </div>
    </div>
</template>
<script setup lang="ts">
import {ref} from 'vue';
import { Spinner } from 'flowbite-vue';

//atom-component
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

defineProps({
    personalMissionStatement:{
        type:Object,
        default:null,
    }
})


const form = ref<Form>(new Form({
  mission_statement: ''
}))

function submit() {
    console.log(form.value)
    //update or store
}


</script>
<style scoped>

.custom-style{
    background-color: transparent;
    border: none;
    border-radius: 5px;
}
.custom-style:hover{
    background-color: ghostwhite;
}
.custom-style:focus{
    border-color: #007bff; /* Change the border color when in focus */
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>