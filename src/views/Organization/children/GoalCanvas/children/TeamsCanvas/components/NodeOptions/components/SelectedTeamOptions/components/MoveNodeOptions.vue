<template>
    <Modal ref="modal">
        <div class="w-[500px] pb-3 modal-content bg-white rounded">
            <div class="p-4 flex w-full ">
                <div class="w-full text-[17px] font-semibold">Move Team</div>
                <div class="w-[20px] flex justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>
            </div>
            <div class="px-4 text-sm text-gray-600">
                <span>Update the teams hierarchy by moving the nodes.</span>
            </div>
            <div class="px-4 py-2 text-sm text-gray-600">
                <div v-if="siblings.length > 1" class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 hover:rounded-md" @click="clipForReordering">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-reconnect-team.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold">Reorder Vertically</div>
                        <span class="italic text-sm">Move the team, to either up or down, from it's current position.</span>
                    </div>
                </div>
                <div class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 hover:rounded-md">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-move-to-another-parent.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold">Reconnect Team</div>
                        <span class="italic text-sm">Reconnect to another Parent Team.</span>
                    </div>
                </div>
                <div v-if="selectedHuddle.parent_id" class="cursor-pointer flex h-[80px] items-center px-8 hover:bg-gray-200 hover:rounded-md">
                    <div class="h-full flex"><img width="40" src="@/assets/images/goalcanvas/icon-orphan.svg" /></div>
                    <div class="ml-3">
                        <div class="text-[16px] font-semibold">Orphan Team</div>
                        <span class="italic text-sm">This team will no longer be connected to a parent team, <br>which will place it among the top level teams in the canvas.</span>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref} from 'vue';

//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
import type { Huddle } from '@/types/Huddle/Huddle';

const modal = ref<typeof Modal>()

const selectedHuddle = computed(() => {
    return goalCanvasStore().current_item
})

const siblings = computed(() => {
    return huddleStore().entries.filter((huddle:Huddle) => {
        return huddle.parent_id === selectedHuddle.value?.parent_id
    })
})

function show(){
 modal.value!.show()
}


function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function clipForReordering(){
    goalCanvasStore().clip_for_reordering = selectedHuddle.value
    hide()
}
defineExpose({
    show
})

</script>