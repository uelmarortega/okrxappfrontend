<template>
    <div>
        <Transition name="slide-fade">
            <div class="clipped-overview" v-if="clipForReconnect" >
                <div class="mt-2 shadow-md bg-white rounded-md mr-2 dark:bg-black-700">
                    <div class="p-3 text-center">
                        <div class="text-[14px] font-semibold dark:text-white">Connect new Parent Team</div>
                        <p class="text-[11px] text-gray-500 dark:text-black-400"> 
                              You have selected a team to connect to another<br> team. Select a new parent team for it.
                        </p>
                    </div>
                    <div class="bg-light border-t p-2 flex justify-end dark:bg-black-700 dark:border-t-gray-600">
                        <Button color="alternative" @click="cancel" type="button" class="rounded-full text-sm px-2 py-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white" pill>
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed } from 'vue';
import { Button} from 'flowbite-vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

 
 const clipForReconnect = computed(() => {
     return goalCanvasStore().clipForReconnect
 })

 function cancel (){
     goalCanvasStore().clipForReconnect = null
 }
</script>
<style lang="scss" scoped>
.clipped-overview{
    position: absolute; right: 0px; top: 0px; z-index: 2; width: 300px;
}

$transition: all .3s ease;

.slide-fade-enter-active {
  transition: $transition;
}
.slide-fade-leave-active {
  transition: $transition;
}
.slide-fade-enter, .slide-fade-leave-to
/* .slide-fade-leave-active below version 2.1.8 */ {
  transform: translateX(100%);
  opacity: 0;
}
</style>