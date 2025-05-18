<template>
    <div class="option-container relative w-5 h-5 flex justify-end items-center" @mouseover="show"  @mouseleave="hideLater" >
        <Fa :icon="['fas', 'ellipsis-h']" class="icon-ellipsis-h dark:text-black-400"/>
        <div class="options-list absolute left-[80%] top-0">
            <div class="item mb-1">
                <transition name="expand">
                    <button v-if="showBtn1" @click="editModal.show()" type="button" class="border shadow-sm flex items-center justify-center text-indigo-600 w-6 h-6 bg-white rounded-full dark:bg-black-700 dark:border-gray-600">
                        <Fa :icon="['fal', 'pen-to-square']" class="text-[10px]"/>
                    </button>
                </transition>
            </div>
            <div class="item mb-1">
                <transition name="expand">
                    <button v-if="showBtn2" @click="addModalComp.show()" type="button" class="border shadow-sm flex items-center justify-center text-green-400 w-6 h-6 bg-white rounded-full dark:bg-black-700 dark:border-gray-600">
                        <Fa :icon="['fal', 'plus']" class="text-[10px]"/>
                    </button>
                </transition>
            </div>
            <div class="item mb-1">
                <transition name="expand">
                    <button v-if="showBtn3" @click="moveModal.show()"  type="button" class="border shadow-sm flex items-center justify-center text-amber-400 w-6 h-6 bg-white rounded-full dark:bg-black-700 dark:border-gray-600">
                        <Fa :icon="['fal', 'arrows-up-down-left-right']" class="text-[10px]"/>
                    </button>
                </transition>
            </div>
            <div class="item mb-1">
                <transition name="expand">
                    <button v-if="showBtn4" @click="deleteModal.show()"  type="button" class="border shadow-sm flex items-center justify-center text-red-400 w-6 h-6 bg-white rounded-full dark:bg-black-700 dark:border-gray-600">
                        <Fa :icon="['fal', 'trash-alt']" class="text-[10px]"/>
                    </button>
                </transition>
            </div>
        </div>
        <EditModal ref="editModal" :huddle="huddle"/>
        <AddModal ref="addModalComp" :parent-huddle="huddle"/>
        <MoveNodeOptions ref="moveModal"/>
        <DeleteTeamModal ref="deleteModal"/>
    </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, watch } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

//related component
import EditModal from '../../EditModal/index.vue'
import AddModal from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/AddModal/index.vue'
import MoveNodeOptions from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/NodeOptions/components/SelectedTeamOptions/components/MoveNodeOptions.vue'
import DeleteTeamModal from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/NodeOptions/components/SelectedTeamOptions/components/DeleteTeamModal.vue'

defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})

const visible = ref(false)
const timeout = ref<any>(null)
const showBtn1 = ref(false)
const showBtn1Timeout= ref<any>(null)
const showBtn2 = ref(false)
const showBtn2Timeout= ref<any>(null)
const showBtn3 = ref(false)
const showBtn3Timeout=ref<any>(null)
const showBtn4 = ref(false)
const showBtn4Timeout= ref<any>(null)
const editModal = ref()
const addModalComp = ref()
const moveModal = ref()
const deleteModal = ref()


function show(){
   visible.value = true
   clearTimeout(timeout.value)
}

function hideLater(){
    clearTimeout(timeout.value);
    timeout.value = setTimeout(() => {
        clearTimeout(timeout.value);
            visible.value = false
    }, 500);
}

watch(() => visible.value, () => {
    clearTimeout(timeout.value)
    clearTimeout(showBtn1Timeout.value)
    clearTimeout(showBtn2Timeout.value)
    clearTimeout(showBtn3Timeout.value)
    clearTimeout(showBtn4Timeout.value)
    if(visible.value) {
        showBtn1.value = true
        showBtn1Timeout.value = setTimeout(() => {
            showBtn2.value = true
            showBtn2Timeout.value = setTimeout(() => {
                showBtn3.value = true
                showBtn3Timeout.value = setTimeout(() => {
                    showBtn4.value = true
                }, 100)
            }, 100)
        }, 100)
    } else {
        showBtn4.value = false
        showBtn4Timeout.value = setTimeout(() => {
            showBtn3.value = false
            showBtn3Timeout.value = setTimeout(() => {
                showBtn2.value = false
                showBtn2Timeout.value = setTimeout(() => {
                    showBtn1.value = false
                }, 100)
            }, 100)
        }, 100)
    }
}, { immediate: true })
</script>
<style scoped>
.option-container{
    transform: all .2s ease;
    z-index: 100;
}
.icon-ellipsis-h{
    transform: translateY(-3px);
}

.options-list {
    z-index: 3;
}

::-webkit-scrollbar {
  width: 5px;
  /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent;
  /* Color of the tracking area */
}

::-webkit-scrollbar-track:hover {
  background: #f1f1f1;
  /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  /* Color of the scroll thumb */
  border-radius: 3px;
  /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f;
  /* Color of the thumb on hover */

}

</style>