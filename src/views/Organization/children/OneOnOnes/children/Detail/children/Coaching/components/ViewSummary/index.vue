<template>
  <Modal ref="modal" title="">
    <div class="bg-white rounded w-[800px] dark:bg-black-700">
      <div class="flex items-center border-b px-4 py-4 dark:border-b-gray-600">
        <p class="text-gray-900 dark:text-white">Coaching Summary</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" @click="hide" />
      </div>

      <PerfectScrollbar ref="scrollbar" class="h-[720px]" :options="{ wheelPropagation: false }">
        <div class="mb-3 px-4 max-w-[600px] mx-auto">
          <div class="pt-4">
            <!-- SUMMARIES -->
            <SummaryCoaching :coachingLog="coachingLog" :oneOnOneUsers="oneOnOneUsers" />
          </div>
        </div>
      </PerfectScrollbar>

      <div class="text-center border-t border-gray-300 py-4 dark:border-t-gray-600" v-if="coachingLog">
        <Button color="light" size="sm" class="mr-2 dark:!text-white dark:!bg-black-600 dark:focus:ring-0" @click="hide">
          <Fa :icon="['fal', 'close']" class="mr-1" /> Close Summary
        </Button>
        <div class="inline-block mr-2" v-tooltip.hover
          :title="!isAcknowledged ? 'Coaching log needs to be acknowledged by the leader and member before you can send an email.' : ''">
          <SendToEmail :coachingLog="coachingLog" />
        </div>
        <div class="inline-block mr-2" v-tooltip.hover
          :title="!isAcknowledged ? 'Coaching log needs to be acknowledged by the leader and member before you can download the pdf file.' : ''">
          <Button color="light" size="sm" class="mr-2 dark:!text-white dark:!bg-black-600 dark:focus:ring-0" :disabled="!isAcknowledged" @click="emits('download')">
            <Spinner color="purple" v-if="busy" class="mr-1 inline-block" />
            <Fa :icon="['fal', 'file-pdf']" class="mr-1" v-else />

            Download to PDF
          </Button>
        </div>

      </div>

    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'
import { Button, Spinner } from 'flowbite-vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import SummaryCoaching from './components/summary.vue'
import SendToEmail from '../SendMailButton.vue'

const props = defineProps({
  coachingLog: {
    type: Object,
    required: true
  },
  oneOnOneUsers: {
    type: Array,
    required: true
  },
  busy: {
    type: Boolean,
  }
})

const emits = defineEmits(['download', 'send'])
const modal: any = ref(null)
const isAcknowledged = computed(() => props.coachingLog?.leader_acknowledged && props.coachingLog?.member_acknowledged)

function show() {
  modal.value.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})

</script>