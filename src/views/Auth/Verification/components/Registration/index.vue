<template>
    <div class="lg:flex md:flex self-start text-center w-full place-items-center grow lg:px-[400px] md:px-[150px] px-[50px]">
        <div class="lg:w-1/2 md:w-1/2">
            <WhyHuddleBoard/>
        </div>
        <div class="w-1/2">
            <AccountSetupVue :user="user!" v-if="user" @send-error="$emit('sendErrorConfirmation')"/>
        </div>
    </div>
    <div class="h-full flex justify-center">
        <div class="absolute bottom-0">
          <p class="text-sm">Already have an account? <a href="/login" class="text-indigo-500">Login Here</a></p>
        </div>
      </div>
</template>
<script setup lang="ts">
//npm
import type { PropType } from 'vue';
//related components
import WhyHuddleBoard from './components/WhyHuddleBoard.vue'
import AccountSetupVue from './components/AccountSetup.vue';
//type
import type { User } from '@/types/User/User';

defineProps({
  user: {
    type: Object as PropType<User>,
    required:true
  }
})

defineEmits(['sendErrorConfirmation'])
</script>