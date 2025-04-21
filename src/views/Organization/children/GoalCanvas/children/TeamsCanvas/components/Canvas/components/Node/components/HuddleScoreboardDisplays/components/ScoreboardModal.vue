<template>
    <Modal ref="modal" v-if="selectedHuddle">
        <div class="w-[800px] bg-white rounded dark:bg-black-700">
            <div class="p-4 border-b-2 flex w-full dark:border-b-gray-600">
                <div class="w-full text-md font-semibold dark:text-white"><b>{{ selectedHuddle.team_name }}</b></div>
                <div class="w-[20px] flex justify-end cursor-pointer">
                    <Fa :icon="['fal', 'times']" @click="hide" class="dark:text-black-400" />
                </div>
            </div>
            <PerfectScrollbar class="max-h-[800px] min-h-[300px] p-5">
                <OkrxDisplays class="mt-3" :okrxDisplayableId="selectedHuddle.huddle_id" okrxDisplayableType="huddle"
                    :okrxDisplayType="OkrxDisplayType.Team" />
            </PerfectScrollbar>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref } from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

// common components
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'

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