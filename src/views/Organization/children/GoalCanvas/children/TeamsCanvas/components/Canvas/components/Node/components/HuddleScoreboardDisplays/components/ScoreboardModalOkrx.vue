<template>
  <Modal ref="modal" v-if="selectedHuddle">
      <div class="w-[800px] bg-white rounded">
          <div class="p-4 border-b-2 flex w-full ">
              <div class="w-full text-md font-semibold"><b>{{ selectedHuddle.team_name }}</b></div>
              <div class="w-[20px] flex justify-end cursor-pointer">
                  <Fa :icon="['fal', 'times']" @click="hide" />
              </div>
          </div>
          <PerfectScrollbar class="max-h-[800px] min-h-[300px] p-5" v-if="okrxs">
            <div class="relative grow mb-4" v-for="(okrx) in okrxs" :key="okrx.okrx.okrx_id">
              <OkrxVue v-if="okrx" :okrx="okrx.okrx" :read-only="true"/>
            </div>
          </PerfectScrollbar>
      </div>
  </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, ref} from 'vue';
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'

//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

// common components
import OkrxVue from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/index.vue'

defineProps({
  okrxs: {
    type: Array as any,
    required: true
  },


})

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