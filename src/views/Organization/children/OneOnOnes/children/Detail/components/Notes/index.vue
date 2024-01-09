<template>
  <div class="p-3">
    <div class="bg-yellow-50 min-h-[200px] h-full border rounded relative">
      <div v-if="currentSession" class="h-full">
        <Note :key="currentSession.session_id + 'private'" :isVisible="privacy === NotePrivacy.Private"
          v-show="privacy === NotePrivacy.Private" :session="currentSession" :privacy="NotePrivacy.Private">
          <template #appendToolbar>
            <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
          </template>
        </Note>
        <Note :key="currentSession.session_id + 'shared'" :isVisible="privacy === NotePrivacy.Shared"
          v-show="privacy === NotePrivacy.Shared" :session="currentSession" :privacy="NotePrivacy.Shared">
          <template #appendToolbar>
            <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
          </template>
        </Note>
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
          <CreateSession label="Write Notes" :one-on-one="oneOnOne" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch, onMounted } from 'vue'

// stores
import { sessionStore } from '@/stores/session/session'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// types
import CreateSession from '../CreateSession.vue'
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Note from './components/Note.vue'
import { noteStore } from '@/stores/note/note'
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { format } from 'date-fns'
import Cookies from 'js-cookie'

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const privacyOptions = [
  { label: 'Private', value: NotePrivacy.Private },
  { label: 'Shared', value: NotePrivacy.Shared }
]

// states
const privacy = ref<NotePrivacy>(NotePrivacy.Shared)

// computed
const currentSession = computed(() =>
  sessionStore().entries.find(
    (i) => i.session_date === format(oneOnOneStore().currentDate, 'yyyy-MM-dd')
  )
)

// methods
function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_privacy', privacy.value)
  }, 100);
}

onMounted(() => {
  privacy.value = Cookies.get('note_privacy') as NotePrivacy || NotePrivacy.Shared
})

watch(
  () => currentSession.value,
  () => {
    noteStore().listen(currentSession.value?.session_id || 0, 'session')
  }
)
</script>
