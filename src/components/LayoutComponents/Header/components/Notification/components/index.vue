<template>
    <Teleport to="body" v-if="onClick">
        <div  class="absolute z-50 top-0 right-0 h-full w-full bg-neutral-500/50 shadow-xl transition-all duration-300 ease-in-out ">
            <div class="absolute z-50 top-0 right-0 h-full w-[400px] bg-white transition-all" ref="notificationPanel" >
                <div class="p-4 border-b-2">
                    <span class="font-bold">Notifications</span>
                    <Fa :icon="['fal', 'times']" class="text-gray-600 cursor-pointer float-right hover:text-gray-800 " @click="onClick = false"/> 
                </div>
                <LoaderPlaceholder class="p-5" v-if="!isLoaded"/>
                <div
                    ref="scrollbar"
                    class=" overflow-y-auto max-h-full"
                    v-else-if="hasNotification"
                >
                <div v-for="(notification, index) in notificationStore().entries" :key="'notification_id' ? notification['notification_id'] : index" @click="$emit('closeNotification')">
                    <HuddleNotification :notification="notification" v-if="isMatch('huddle', notification.type)" />
                    <OneOnOne  :notification="notification" v-if="isMatch('one_on_one', notification.type)" />
                    <WinWinNotification :notification="notification" v-if="isMatch('win_win', notification.type)" />
                    <RetrospectiveNotification  :notification="notification" v-if="isMatch('retrospective', notification.type)"/>
                </div>
                </div>
                <div class="p-4" v-else>
                    <span class="text-gray-600 text-[14px]">No Notifications</span>
                </div>
            </div>
        </div>

    </Teleport>
   
</template>
<script setup lang="ts">
//npm
import { ref, computed, onMounted} from 'vue';
import { useInfiniteScroll,  onClickOutside} from '@vueuse/core'
//store
import { notificationStore } from '@/stores/notification';
//atom component
import LoaderPlaceholder from '../components/LoaderPlaceHolder.vue';
//related component
import HuddleNotification from './Huddle/index.vue'
import WinWinNotification from './WinWin/index.vue'
import OneOnOne from './OneOneOne/index.vue'
import RetrospectiveNotification from './Retrospective/index.vue'

const scrollbar = ref<HTMLElement | null>(null)
const notificationPanel = ref(null)
const isLoaded = ref(false)
const onClick = ref(false)


function fetch(){
    notificationStore().fetch()?.then(() => {
        isLoaded.value = true
    })
}

useInfiniteScroll(scrollbar,
() => {
    fetch()
})

const hasNotification = computed(() => {
    return notificationStore().entries.length > 0
})

onClickOutside(notificationPanel, () => {
   onClick.value = false
})

function isMatch(component:string, type: any){
    var notification_types = {
        "huddle" : "App\\Notifications\\Huddle",
        "win_win" : "App\\Notifications\\WinWin",
        "one_on_one" : "App\\Notifications\\OneOnOne",
        "retrospective":"App\\Notifications\\Retrospective"
    }
    return type.includes(notification_types[component as keyof typeof notification_types])
}

function notificationShow(){
    if(!hasNotification.value){
        fetch()
    }else{
           isLoaded.value = true
    }
    onClick.value = !onClick.value
}

defineExpose({
    notificationShow
})

onMounted(async() =>{
    if(notificationStore().entries.length === 0){
        fetch()
    }else{
        isLoaded.value = true
    }
    
})

</script>
<style lang="scss" scoped>
.loading-indicator {
  position: absolute;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  background-color: hsla(0, 0%, 100%, 0.3);

  .spinner {
    position: absolute;
    width: 300px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
::-webkit-scrollbar {
  width: 7px; /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent; /* Color of the tracking area */
}
::-webkit-scrollbar-track:hover {
  background: #f1f1f1; /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4; /* Color of the scroll thumb */
  border-radius: 5px; /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f; /* Color of the thumb on hover */
  
}

</style>
