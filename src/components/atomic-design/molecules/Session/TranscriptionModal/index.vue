<template>
  <Modal ref="modal">
    <div class="w-[50rem]">
      <div class="bg-gray-50 p-4 flex justify-between items-center border-b rounded-t dark:border-b-gray-600 dark:bg-black-700">
        <div>
          <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Transcription</h1>
        </div>
        <div>
          <button type="button" class="outline-none ring-0 focus:outline-none dark:text-black-400 dark:hover:text-white" @click.prevent="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div class="w-full bg-white rounded-b dark:bg-black-700">
        <PerfectScrollbar class="max-h-[500px] p-3">
          <TranscriptionItem v-for="item in transcriptionItems" :key="item.id+item.user_id+item.timestamp" :transcription="item" />
        </PerfectScrollbar>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// custom types
import type { Session } from '@/types/Session/Session';

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import TranscriptionItem from './components/TranscriptionItem.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true,
  }
})

// refs
const modal = ref<typeof Modal | null>(null)

// computed
const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.is_present && i.session_id === props.session.session_id))
const transcriptionItems = computed(() => {
  const transcriptions: any[] = []

  sessionAttendances.value.map((attendance) => {
    attendance.transcription?.map((segments) => {
      segments.segments.map((segment: any) => {
        if (segment.text === '' || segment.text === ' ...') return
        transcriptions.push({
          user_id: attendance.user_id,
          timestamp: (parseInt(segments.timestamp) / 1000) + parseFloat(segment.end),
          ...segment,
        })
      })
    })
  })

  console.log(transcriptions.sort((a, b) => a.timestamp - b.timestamp))

  return transcriptions.sort((a, b) => a.timestamp - b.timestamp)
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