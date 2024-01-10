<template>
  <div class="p-3">
    <div class="bg-yellow-50 min-h-[200px] h-full border rounded relative">
      <div v-if="session" class="h-full">
        <Note :key="session.session_id + 'private'" :isVisible="privacy === NotePrivacy.Private"
          v-show="privacy === NotePrivacy.Private" :session="session" :privacy="NotePrivacy.Private">
          <template #appendToolbar>
            <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
          </template>
        </Note>
        <Note :key="session.session_id + 'shared'" :isVisible="privacy === NotePrivacy.Shared"
          v-show="privacy === NotePrivacy.Shared" :session="session" :privacy="NotePrivacy.Shared">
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
import { ref, type PropType, watch, onMounted } from 'vue'
import Cookies from 'js-cookie'

// stores
import { noteStore } from '@/stores/note/note'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Note from './components/Note.vue'
import CreateSession from '../CreateSession.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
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

// states
const privacy = ref<NotePrivacy>(NotePrivacy.Shared)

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
  () => props.session,
  () => {
    if (props.session)
      noteStore().listen(props.session?.session_id || 0, 'session')
  },
  { immediate: true }
)
</script>
