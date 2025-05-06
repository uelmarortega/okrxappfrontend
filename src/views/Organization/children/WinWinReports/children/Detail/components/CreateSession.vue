<template>
  <div>
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner color="purple" />
      </div>
    </div>
    <button v-else @click="createSession" class="text-primary dark:text-black-400 dark:hover:text-white">{{ label }}</button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import { format } from 'date-fns'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
import { winWinReportStore } from '@/stores/win_win/win_win_report';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})

// states
const form = ref(
  new Form({
    sessionable_id: null,
    sessionable_type: 'win_win_report',
    status: SessionStatus.Pending,
    session_date: null
  })
)

// methods
function createSession() {
  form.value.session_date = format(winWinReportStore().currentDate, 'yyyy-MM-dd')
  sessionStore().post(form.value)
}

onMounted(() => {
  form.value.sessionable_id = props.winWinReport.win_win_report_id
})
</script>
