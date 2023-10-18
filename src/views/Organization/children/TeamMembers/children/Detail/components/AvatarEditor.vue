<template>
    <div class="flex justify-center position-relative p-10">
        <UserAvatar :size="125" :user="user" />
    </div>
    
</template>
<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

//props
defineProps({
  user: Object,
})

</script>