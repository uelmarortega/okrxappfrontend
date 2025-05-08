<template>
  <div>
    <div class="flex items-center">
      <Button v-if="winWinReport.status != 'completed'"
        :to="{ name: 'win_win_report.signature', params: { win_win_report_id: winWinReport.win_win_report_id } }"
        variant="success" @click="macroControl.updateCurrentPage('win_win_report.signature')">
        <Fa :icon="['fal', 'check']" class="mr-2" />
        Complete
      </Button>
      <Button v-else-if="isCurrentUserLeader && winWinReport.child_count === 0"
        v-tippy="{ content: 'Schedule Next WIN:WIN Review' }"
        :to="{ name: 'win_win_report.complete', params: { win_win_report_id: winWinReport.win_win_report_id }, query: { schedule_next: 'true' } }"
        variant="light" class="ml-2 dark:!bg-black-600 dark:focus:ring-0 dark:border-gray-600 dark:text-white">
        <Fa :icon="['fal', 'calendar']" />
      </Button>
      <!-- <span v-if="winWinReport.status == 'completed'"
        class="ml-2 rounded bg-light text-success p-1.5 py-2 border">Completed</span> -->
      <Button v-if="winWinReport.status == 'completed'" v-tippy="{ content: 'View Acknowledgement' }"
        :to="{ name: 'win_win_report.signature', params: { win_win_report_id: winWinReport.win_win_report_id } }"
        variant="primary" class="ml-2">
        <Fa :icon="['fal', 'file-signature']" />
      </Button>

      <!-- session recorder -->
      <Button @click="handleViewRecording" v-if="session?.recording_status === 'completed'"
        v-tippy="'View Session Recording'" class="mx-2 flex items-center space-x-2 bg-primary">
        <Fa :icon="['fal', 'video']" />
        <span>Playback</span>
      </Button>
    </div>


    <!-- session recorder modal -->
    <!-- @vue-ignore -->
    <SessionRecorderModal ref="sessionRecorderModal" :actionableData="winWinReport" :actionableType="Model.WinWinReport"
      :actionable-id="winWinReport.win_win_report_id" :session="session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { Session } from '@/types/Session/Session'

// enums
import Model from '@/enum/modules/Model'

// stores
import { authStore } from '@/stores/auth'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()
const macroControl = useMacroControl()
const isCurrentUserLeader = computed(() => authStore().user_id === props.winWinReport.facilitator_id)

const handleViewRecording = () => {
  sessionRecorderModal.value?.show();
};


</script>