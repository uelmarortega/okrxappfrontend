<template>
  <div ref="expandPanel"
    class="transition-all duration-500 absolute h-full w-0 bg-white right-full border-l shadow-lg z-20">
    <div v-if="displayedInitially" class="content w-[400px] h-full absolute">
      <NoteWidget v-if="activeWidget === 'note'" ref="noteWidget" @close="handleClose" class="grow"
        :winWinReport="winWinReport" :winWinReportId="winWinReport.win_win_report_id" :session="currentSession" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { format } from 'date-fns'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// enums
import Model from '@/enum/modules/Model'

// stores
import { sessionStore } from '@/stores/session/session'
import { winWinReportStore } from '@/stores/win_win/win_win_report';

// relative components
import NoteWidget from './components/NoteWidget/index.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

const emits = defineEmits(['close'])

// states
const isExpanded = ref(false)
const expandPanel = ref<HTMLElement>()
const displayedInitially = ref(false)

const noteWidget = ref<InstanceType<typeof NoteWidget>>()
const activeWidget = ref('') // Default to 'chat'

const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.sessionable_id === props.winWinReport.win_win_report_id && i.sessionable_type === Model.WinWinReport && i.session_date === format(winWinReportStore().currentDate, 'yyyy-MM-dd')
  )
)


// methods
let timeout: any
function expand(yes: boolean) {
  if (!displayedInitially.value) {
    displayedInitially.value = true
  }

  if (expandPanel.value) {
    isExpanded.value = yes
    var content = expandPanel.value.querySelector('.content') as HTMLElement

    expandPanel.value.style.overflow = 'hidden'
    if (content && yes) {
      content.style.display = 'block'
    }

    if (yes) {
      expandPanel.value.style.width = '400px'
    } else {
      expandPanel.value.style.width = '0px'
    }

    clearTimeout(timeout)

    timeout = setTimeout(() => {
      if (expandPanel.value) {
        expandPanel.value.style.overflow = 'visible'
        if (content && !yes) {
          content.style.display = 'none'
        }
      }
    }, 500)
  }
}

function widgetSelection(selected: string) {
  activeWidget.value = selected
}
function handleClose() {
  expand(false)
  emits('close')
}

defineExpose({
  expand,
  widgetSelection,
})
</script>
