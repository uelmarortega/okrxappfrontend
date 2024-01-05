<template>
    <Modal ref="modal">
        <div class="w-[1140px] modal-content  bg-white rounded">
            <div class="p-4 border-b-2 flex">
                <span class="text-md font-semibold w-1/2 items-center" >
                    {{ okrx.xfactor_statement  }}
                </span>
                <div class="w-1/2 flex items-center justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>   
            </div>
            <div class="p-4 bg-[#F3F4F7] border-b-2">
                <FullNamePreview :okrx="okrx" />
            </div>
            <div>
                <ScoreboardTabs @setTabPage="setTabView"/>
            </div>
            <div class="flex flex-grow-1 bg-[#F3F4F7]" v-if="okrx">
                <PerfectScrollbar class="modal-sub-content w-full position-absolute">
                    <div v-if="view == 'Status'">Status</div>
                    <div v-else-if="view == 'Waypoints'">Waypoints</div>
                    <div v-else-if="view == 'Description'">Description</div>
                    <div v-else-if="view == 'Settings'">Settings</div>
                    <ConnectionPage v-else-if="view == 'Connection' && okrx" :okrx="okrx"/>
                </PerfectScrollbar>
              
            </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed} from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//atomic component
import Modal from '../../Modal.vue';

//related component
import FullNamePreview from './components/FullNamePreview.vue'
import ScoreboardTabs from './components/ScoreboardTabs/index.vue'
import ConnectionPage from './components/Connection/index.vue'

//store
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },

})

const modal = ref<typeof Modal>()
const view = ref('Status')

const okrxDisplay = computed(() => {
    return okrxDisplayStore().entries.find((i) => i.okrx_id === props.okrx.okrx_id)
})

function show(){
    if(okrxDisplay.value && okrxDisplay.value.type !== 'reference'){
        modal.value!.show()
    }
}

function setTabView(value:any){
    view.value = value
}

function hide() {
  if (modal.value) {
    modal.value.hide()
    view.value = 'Status'
  }
}

defineExpose({
    show
})

</script>
<style scoped>
.modal-content{
    height: calc(100vh - 100px);
}
.modal-sub-content{
    height: calc(99vh - 300px);
}
</style>
