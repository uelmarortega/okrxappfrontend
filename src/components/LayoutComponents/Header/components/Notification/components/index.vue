<template>
    <Teleport to="body">
        <div  class="absolute z-50 top-0 right-0 h-full w-full bg-neutral-500/50 shadow-xl transition-all duration-300 ease-in-out ">
            <div class="absolute z-50 top-0 right-0 h-full w-[400px] bg-white transition-all" ref="notificationPanel" >
                <div class="p-4 border-b-2">
                    <span class="font-bold">Notifications</span>
                    <Fa :icon="['fal', 'times']" class="text-gray-600 cursor-pointer float-right hover:text-gray-800 " @click="$emit('closeNotification')"/> 
                </div>
                <PerfectScrollbar
                    ref="scrollbar"
                    @ps-y-reach-end="onReachEnd"
                    class="max-h-[94%]"
                >
                <div v-for="(notification, index) in notificationStore().entries" :key="'notification_id' ? notification['notification_id'] : index">
                    <HuddleNotification :notification="notification" v-if="isMatch('huddle', notification.type)" />
                </div>

                </PerfectScrollbar>
            </div>
        </div>
        
    </Teleport>
   
</template>
<script setup lang="ts">
//npm
import { onMounted, ref } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onClickOutside } from '@vueuse/core'
//store
import { notificationStore } from '@/stores/notification';
//related components
import HuddleNotification from './Huddle/index.vue'

const scrollbar = ref<typeof PerfectScrollbar>()
const notificationPanel = ref(null)

function fetch(){
    notificationStore().fetch()
}

const emits = defineEmits(['closeNotification'])

function onReachEnd() {
//@ts-ignore
  if(scrollbar.value?.$el.scrollTop + scrollbar.value?.$el.clientHeight <= scrollbar.value?.$el.scrollHeight){
    fetch()
  }
}
onClickOutside(notificationPanel, () => 
   emits('closeNotification')
)

function isMatch(component:string, type: any){
    var notification_types = {
        "huddle" : "App\\Notifications\\Huddle",
    }
    return type.includes(notification_types[component])
}




onMounted(async() =>{
    fetch()
})

</script>