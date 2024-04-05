<template>
    <Modal ref="modal" v-if="selectedHuddle">
        <div class="w-[800px] bg-white rounded">
            <div class="p-4 border-b-2 flex w-full ">
                <div class="w-full text-md font-semibold"><b>{{ selectedHuddle.team_name }}</b></div>
                <div class="w-[20px] flex justify-end cursor-pointer">
                    <Fa :icon="['fal', 'times']" @click="hide" />
                </div>
            </div>
            <div class="w-full relative " >
                <PerfectScrollbar class="absolute h-[500px] w-full p-2">
                    <Okrxs
                        :okrxableId="selectedHuddle.huddle_id"
                        okrxableType="huddle"
                        :showAll="true"
                    />  
                </PerfectScrollbar>  
            </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
// common components
import Okrxs from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/HuddleScoreboardDisplays/components/Okrxs/index.vue'

const selectedHuddle = computed(() => {
    return goalCanvasStore().currentItem ?? goalCanvasStore().selectedHuddle
})


const modal = ref<typeof Modal>()


function show() {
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