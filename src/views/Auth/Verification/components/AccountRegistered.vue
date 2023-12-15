<template>
    <div class="flex justify-center py-[180px]">
        <div>
            <div class="flex justify-center mb-4">
                <CheckMarkIcon :height="'112'" :width="'112'"/>
            </div>
            <div class="flex justify-center">
                <span class="text-[40px] font-extrabold mb-4 text-gray-700">Account Registered!</span>
            </div>
            <p class="card-text">You have successfully registered your account. You will receive an email to complete your account.</p>
        </div>
    </div>
    
</template>
<script setup lang="ts">
import CheckMarkIcon from './Registration/components/CheckMarkIcon.vue';

</script>