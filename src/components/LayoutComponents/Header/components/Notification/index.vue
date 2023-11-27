<template>
    <div>
        <Fa :id="'notification'" :icon="['fal', 'bell']" class="text-gray-600 cursor-pointer " 
        :class="{ 'notification-bell-active': onClick }" @click="sample" v-tippy="'Notifications'"/> 
    </div>
   <NotificationLists ref="notificationRef"/>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//relative components
import NotificationLists from './components/index.vue'


const onClick = ref(false)
const notificationRef = ref()

function sample(){
    notificationRef.value.notificationShow()
}


</script>