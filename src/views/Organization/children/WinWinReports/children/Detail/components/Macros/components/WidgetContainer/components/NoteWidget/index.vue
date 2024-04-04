<template>
  <div class="h-full flex flex-col bg-yellow-50">

    <div v-if="session">
      <div class="flex border-b items-center bg-yellow-50">
        <div class="flex items-center p-3">
          <div class="text-lg pr-3">
            <Fa :icon="['fad', 'notes']" />
          </div>
          <div>Keep Notes</div>
          <div class="ml-1">
            <Fa v-tippy="`Shared notes are for the participants. </br> Private notes are for your own use.`"
              class="text-gray-400" :icon="['fa', 'info-circle']" />
          </div>
        </div>
        <div class="ml-auto flex items-center pr-2">
          <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
        </div>
      </div>
      <div class="grow">
        <PerfectScrollbar class="flex flex-col h-[720px] pr-1 scrollbar" :options="{ wheelPropagation: false }">
          <Note :key="winWinReportId + 'private'" :isVisible="privacy === NotePrivacy.Private"
            v-show="privacy === NotePrivacy.Private" :privacy="NotePrivacy.Private" :noteable-id="winWinReportId">
          </Note>
          <Note :key="winWinReportId + 'shared'" :isVisible="privacy === NotePrivacy.Shared"
            v-show="privacy === NotePrivacy.Shared" :privacy="NotePrivacy.Shared" :noteable-id="winWinReportId">
          </Note>
        </PerfectScrollbar>
      </div>
    </div>

    <div v-else class="absolute-center text-center">
      <div class="text-primary mb-3">
        <Fa :icon="['fad', 'notes']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg">Keep Notes</div>
        <div class="text-sm mb-3">
          Simple yet powerful tool for jotting down important details and ideas.
        </div>
        <CreateSession label="Write Notes" :winWinReport="winWinReport" />
      </div>
    </div>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted, watch, type PropType } from 'vue';
import Cookies from 'js-cookie'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// store
import { noteStore } from '@/stores/note/note';

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Session } from '@/types/Session/Session';

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Note from './components/Note.vue'
import CreateSession from '../../../../../CreateSession.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  winWinReportId: {
    type: Number,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
})


const privacyOptions = [
  { label: 'Private', value: NotePrivacy.Private },
  { label: 'Shared', value: NotePrivacy.Shared }
]

const privacy = ref<NotePrivacy>(NotePrivacy.Private)

function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_privacy_win_win', privacy.value)
  }, 100);
}


onMounted(() => {
  privacy.value = Cookies.get('note_privacy_win_win') as NotePrivacy || NotePrivacy.Shared
})


watch(
  () => props.winWinReportId,
  () => {
    if (props.winWinReportId)
      noteStore().listen(props.winWinReportId || 0, 'session')
  },
  { immediate: true }
)
</script>