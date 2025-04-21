<template>
    <Modal ref="modal" v-if="selectedHuddle">
        <div class="modal-content bg-white rounded-t dark:bg-black-700">
            <div class="p-4 border-b-2 flex w-full dark:border-b-gray-600">
                <div class="w-full text-md font-semibold dark:text-white">Add OKRX</div>
                <div class="w-[20px] flex justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide" class="dark:text-black-400"/>
                </div>
            </div>
            <div class="w-full relative flex h-[92%] bg-gray-50 dark:bg-black-700" style="z-index: 1;" >
                <PerfectScrollbar class="absolute max-h-full w-full py-10 px-8 border-r border-gray-200">
                    <Brainstorm :okrxableType="'huddle'" :okrxableId="selectedHuddle.huddle_id"/>
                </PerfectScrollbar>
                <div v-if="false" class="w-2/4" style="z-index:999;">
                    <OkrxTemplatePanel />
                </div>
                
            </div>   
            <Footer :huddle="selectedHuddle" />
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import {  computed, ref } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
//common components
import Footer from './components/Footer.vue'
import Brainstorm from './components/Brainstorm/index.vue'
import OkrxTemplatePanel from './components/OKRxTemplatePanel/index.vue'



const selectedHuddle = computed(() => {
    return goalCanvasStore().currentItem ?? goalCanvasStore().selectedHuddle
})




const modal = ref<typeof Modal>()


function show(){
 modal.value!.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
 

defineExpose({
    show
})

</script>
<style scoped>
.modal-content{
    height:calc(86vh - 30px);
    width:calc(190vh - 10px);
}
</style>