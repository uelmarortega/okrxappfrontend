<template>
  <Modal ref="modal">
    <div class="w-[60rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t">
        <div class="flex justify-between items-center" v-if="actionableType != Model.Huddle">
          <div class="flex items-center space-x-2">
            <Fa :icon="['fas', 'circle-video']" class="text-md text-gray-700" />
            <h1 class="text-gray-700 text-md font-medium leading-normal">{{ actionableData?.name }}</h1>
          </div>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full bg-white rounded-b">
        <PerfectScrollbar class="max-h-[900px] p-3">
          <Recorder class="p-10" :actionableData="actionableData" :actionableId="actionableId"
            :actionableType="actionableType" :session="session" />
        </PerfectScrollbar>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// enums
import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Session } from '@/types/Session/Session'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Recorder from '@/components/atomic-design/molecules/Session/Recorder/index.vue';

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

// refs
const modal = ref<typeof Modal | null>(null)

//functions
function show() {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  modal.value?.hide()
}

defineExpose({
  show,
  hide
})
</script>