<template>
  <div class="bg-yellow-50 min-h-[200px] h-full border rounded-b relative">
    <div v-if="session" class="h-full">
      <Note
        :key="session.session_id + 'private'"
        :isVisible="privacy === NotePrivacy.Private"
        v-show="privacy === NotePrivacy.Private"
        :oneOnOne="oneOnOne"
        :session="session"
        :privacy="NotePrivacy.Private"
      >
        <template #appendToolbar>
          <Select
            class="w-[100px]"
            @change="handlePrivacyChange"
            v-model="privacy"
            :options="privacyOptions"
            size="sm"
          />
        </template>
      </Note>
      <Note
        :key="session.session_id + 'shared'"
        :isVisible="privacy === NotePrivacy.Shared"
        v-show="privacy === NotePrivacy.Shared"
        :oneOnOne="oneOnOne"
        :session="session"
        :privacy="NotePrivacy.Shared"
      >
        <template #appendToolbar>
          <Select
            class="w-[100px]"
            @change="handlePrivacyChange"
            v-model="privacy"
            :options="privacyOptions"
            size="sm"
          />
        </template>
      </Note>
      <Note
        :key="session.session_id + NotePrivacy.PrivateSharedWithCoach"
        :isVisible="privacy === NotePrivacy.PrivateSharedWithCoach"
        v-show="privacy === NotePrivacy.PrivateSharedWithCoach"
        :oneOnOne="oneOnOne"
        :session="session"
        :privacy="NotePrivacy.PrivateSharedWithCoach"
        v-if="!isAuthResultCoach"
      >
        <template #appendToolbar>
          <Select
            @change="handlePrivacyChange"
            v-model="privacy"
            :options="privacyOptions"
            size="sm"
          />
        </template>
      </Note>
      <div v-else class="h-full">
        <Note
          v-for="note in shareWithCoachNotes"
          :key="note.note_id + NotePrivacy.PrivateSharedWithCoach"
          :isVisible="privacy === NotePrivacy.PrivateSharedWithCoach + '-' + note.note_id"
          v-show="privacy === NotePrivacy.PrivateSharedWithCoach + '-' + note.note_id"
          :oneOnOne="oneOnOne"
          :session="session"
          :privacy="NotePrivacy.PrivateSharedWithCoach"
          :note="note"
        >
          <template #appendToolbar>
            <Select
              class="max-w-[200px]"
              @change="handlePrivacyChange"
              v-model="privacy"
              :options="privacyOptions"
              size="sm"
            />
          </template>
        </Note>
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
        <CreateSession label="Write Notes" :one-on-one="oneOnOne" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import Cookies from 'js-cookie'

// stores
import { noteStore } from '@/stores/note/note'
import { userStore } from '@/stores/user'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Note from './components/Note.vue'
import CreateSession from '../../../CreateSession.vue'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>
  }
})

const route = useRoute()

// states
const privacy = ref()

// computed
const isAuthResultCoach = computed(() =>
  useOneOnOne().checkIfAuthIsCoachOfTeamMember(props.oneOnOne.one_on_one_id)
)
const privacyOptions = computed(() => {
  const options = [
    { label: 'Private', value: NotePrivacy.Private.toString() },
    { label: 'Shared', value: NotePrivacy.Shared.toString() }
  ]

  if (isAuthResultCoach.value) {
    shareWithCoachNotes.value.map((_note) => {
      const _user = userStore().entries.find((i) => i.user_id == _note.created_by)

      options.push({
        label: `Shared to you by ${_user?.profile?.first_name}`,
        value: NotePrivacy.PrivateSharedWithCoach + '-' + _note.note_id
      })
    })
  } else {
    options.push({ label: 'Private Shared with Coach', value: NotePrivacy.PrivateSharedWithCoach })
  }

  return options
})
const shareWithCoachNotes = computed(() =>
  noteStore().entries.filter(
    (i) =>
      i.privacy == NotePrivacy.PrivateSharedWithCoach &&
      i.noteable_id == props.session?.session_id &&
      i.noteable_type == 'session'
  )
)

// methods
function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_privacy', privacy.value)
  }, 100)
}
function initializePrivacy() {
  privacy.value = (Cookies.get('note_privacy') as NotePrivacy) || NotePrivacy.Shared

  if (route.query.note_id) {
    privacy.value = NotePrivacy.PrivateSharedWithCoach + '-' + route.query.note_id
  } else if (privacy.value == NotePrivacy.PrivateSharedWithCoach) {
    privacy.value = NotePrivacy.Shared
    console.log(!Object.values(NotePrivacy).includes(privacy.value))
    console.log(privacy.value)
  }
}

onMounted(() => {
  initializePrivacy()
})

watch(
  () => [props.session, route.query.note_id],
  () => {
    if (props.session) {
      initializePrivacy()

      noteStore().listen(props.session?.session_id || 0, 'session')

      noteStore().get({
        params: {
          noteable_id: props.session.session_id,
          noteable_type: 'session',
          privacy: NotePrivacy.PrivateSharedWithCoach
        },
        use_fetch_history: true
      })
    }
  },
  { immediate: true }
)
</script>
