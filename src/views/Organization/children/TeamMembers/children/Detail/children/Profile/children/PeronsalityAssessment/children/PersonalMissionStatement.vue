<template>

      
        <div class="flex flex-col position-relative text-sm">
        <label class="text-gray-600 mb-3">Personal Mission Statement</label>

          <Textarea :modelValue="''" :placeholder="'--'"  class="p-1 custom-style" ></Textarea>
       

    </div>
</template>
<script setup lang="ts">
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';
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