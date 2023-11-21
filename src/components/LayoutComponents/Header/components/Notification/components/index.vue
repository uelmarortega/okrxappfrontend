<template>
    <Teleport to="body">
        <div  class="absolute z-50 top-0 right-0 h-full w-full bg-neutral-500/50 shadow-xl transition-all duration-300 ease-in-out ">
            <div class="absolute z-50 top-0 right-0 h-full w-[400px] bg-white transition-all" ref="notificationPanel" >
                <div class="p-4 border-b-2">
                    <span class="font-bold">Notifications</span>
                    <Fa :icon="['fal', 'times']" class="text-gray-600 cursor-pointer float-right hover:text-gray-800 " @click="$emit('closeNotification')"/> 
                </div>
                <LoaderPlaceholder class="p-5" v-if="!isLoaded"/>
                <PerfectScrollbar
                    ref="scrollbar"
                    @ps-y-reach-end="onReachEnd"
                    class="max-h-[94%]"
                    v-else-if="hasNotification"
                >
                <div v-for="(item, index) in notificationStore().entries" :key="'notification_id' ? item['notification_id'] : index">
                    <div class="border-b hover:bg-[#f8f8f8] p-3">
                        {{ item.type }}
                    </div>
                    
                </div>
              
                </PerfectScrollbar>
                <div class="p-4" v-else>
                    <span class="text-gray-600 text-[14px]">No Notifications</span>
                </div>
            </div>
        </div>

    </Teleport>
   
</template>
<script setup lang="ts">
//npm
import { onMounted, ref, computed } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onClickOutside } from '@vueuse/core'
//store
import { notificationStore } from '@/stores/notification';
//atom component
import LoaderPlaceholder from '../components/LoaderPlaceHolder.vue';

const scrollbar = ref<typeof PerfectScrollbar>()
const notificationPanel = ref(null)
const isLoaded = ref(false)
function fetch(){
    notificationStore().fetch()?.then(() => {
        isLoaded.value = true
    })
}

const hasNotification = computed(() => {
    return notificationStore().entries.length > 0
})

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


onMounted(async() =>{
    fetch()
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
</style>
