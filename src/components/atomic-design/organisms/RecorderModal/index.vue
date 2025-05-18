<template>
  <Modal ref="modal">
    <div class="w-[60rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t dark:bg-black-700 dark:border-b-gray-600">
        <div class="flex justify-between items-center">
          <div class="flex items-center space-x-2">
            <Fa :icon="['fas', 'circle-video']" class="text-md text-gray-700 dark:text-white" />
            <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">{{ sessionable?.name }}</h1>
          </div>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full bg-white rounded-b dark:bg-black-700">
        <PerfectScrollbar class=" max-h-[calc(100vh-100px)] p-3">
          <Recorder class="p-6 pt-2" :session="session" :isModal="isModal" />
        </PerfectScrollbar>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { Session } from '@/types/Session/Session'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Recorder from '@/components/atomic-design/molecules/Session/Recorder/index.vue';
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { winWinReportStore } from '@/stores/win_win/win_win_report';
import { huddleStore } from '@/stores/huddle/huddle';
import { retrospectiveStore } from '@/stores/retrospective/retrospective';
import { reportOutStore } from '@/stores/report_out/report_out';
import Model from '@/enum/modules/Model';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isModal: {
    type: Boolean
  }
})

// refs
const modal = ref<typeof Modal | null>(null)

// computed
const sessionable = computed(() => {
  switch (props.session.sessionable_type) {
    case Model.OneOnOne:
      return oneOnOneStore().entries.find(i => i.one_on_one_id == props.session.sessionable_id)
    case Model.WinWinReport:
      return winWinReportStore().entries.find(i => i.win_win_report_id == props.session.sessionable_id)
    case Model.Huddle:
      return huddleStore().entries.find(i => i.huddle_id == props.session.sessionable_id)
    case Model.Retrospective:
      return retrospectiveStore().entries.find(i => i.retrospective_id == props.session.sessionable_id)
    case Model.ReportOut:
      return reportOutStore().entries.find(i => i.report_out_id == props.session.sessionable_id)
  }
  return
})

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