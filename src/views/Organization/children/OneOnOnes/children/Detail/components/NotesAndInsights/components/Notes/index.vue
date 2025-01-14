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
import Cookies from 'js-cookie'

// stores
import { noteStore } from '@/stores/note/note'
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { employmentProfileStore } from '@/stores/employment/employment_profiles'
import { authStore } from '@/stores/auth'
import { userStore } from '@/stores/user'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// common components
import Select from '@/components/atomic-design/atoms/Select.vue'

// relative components
import Note from './components/Note.vue'
import CreateSession from '../../../CreateSession.vue'
import { useRoute } from 'vue-router'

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
const oneOnOneUserMember = computed(() =>
  oneOnOneUserStore().entries.find(
    (i) => i.one_on_one_id == props.oneOnOne.one_on_one_id && i.role == OneOnOneUserRole.Member
  )
)
const isAuthResultCoach = computed(() => {
  const employment_profile = employmentProfileStore().entries.find(
    (i) => i.user_id == oneOnOneUserMember.value?.user_id
  )
  return employment_profile?.result_coach == authStore().user_id
})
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

onMounted(() => {
  privacy.value = (Cookies.get('note_privacy') as NotePrivacy) || NotePrivacy.Shared
  
  if (route.query.note_id) {
    privacy.value = NotePrivacy.PrivateSharedWithCoach + '-' + route.query.note_id
  }
})

watch(
  () => props.session,
  () => {
    if (props.session) {
      noteStore().listen(props.session?.session_id || 0, 'session')

      noteStore()
        .get({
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
