<template>
    <div>
        <Fa :id="'notification'" :icon="['fal', 'bell']" class="text-gray-600 cursor-pointer " 
        :class="{ 'notification-bell-active': onClick }" @click="onClick = true"/> 
        <Tooltip ref="tooltip" :triggerElId="'notification'" placement="top" size="sm">
            <span>Notifications</span>
        </Tooltip>
    </div>
   <NotificationLists v-if="onClick" @closeNotification="onClick = false"/>
</template>
<script setup lang="ts">
//npm
import { ref } from 'vue';

//atomic components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

//relative components
import NotificationLists from './components/index.vue'


const onClick = ref(false)


</script>