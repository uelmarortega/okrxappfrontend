<template>
  <div class="p-4" v-if="!isLoadedOnce">
    <LoaderPlaceholder />
  </div>
  <RickTextEditor
    v-else
    :debounce="1000"
    @change="handleUpdated"
    v-model="form.text"
    label="Keep Notes"
    class="h-full dark:bg-black-600 dark:text-white"
  >
    <template #prependToolbar>
      <div v-if="form.busy" class="flex mr-5 items-center">
        <Spinner color="purple" class="mr-2" />
        Saving...
      </div>
    </template>
    <template #appendToolbar>
      <slot name="appendToolbar" />
    </template>
  </RickTextEditor>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, nextTick, watch, computed } from 'vue'
import { Spinner } from 'flowbite-vue'

// composables
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// stores
import { noteStore } from '@/stores/note/note'
import { authStore } from '@/stores/auth'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Note } from '@/types/Note/Note'

// common components
import RickTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import NotePrivacy from '@/enum/modules/note/NotePrivacy'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  privacy: {
    type: String as PropType<NotePrivacy>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  note: {
    type: Object as PropType<Note>,
  },
  isVisible: {
    type: Boolean
  }
})

let abortController: AbortController

// states
const form = ref(
  new Form({
    noteable_id: null,
    noteable_type: null,
    text: null,
    privacy: null
  })
)
const isLoadedOnce = ref(false)

// computed
const note = computed(() =>
  props.note || noteStore().entries.find((i) => {
    let is_match = i.noteable_id == props.session.session_id && i.noteable_type == 'session' && i.privacy == props.privacy

    if (is_match) {
      if (props.privacy === NotePrivacy.Shared) {
        return true
      } else if (props.privacy === NotePrivacy.Private) {
        return i.created_by == authStore().user?.user_id
      } else if (props.privacy === NotePrivacy.PrivateSharedWithCoach && authOneOnOneUser.value && Object.values(OneOnOneUserRole).includes(authOneOnOneUser.value?.role)) {
        return i.created_by == authOneOnOneUser.value?.user_id
      }
    }
    return false
  })
)
const authOneOnOneUser = computed(() =>
  useOneOnOne().getAuthOneOnOneUser(props.oneOnOne.one_on_one_id)
)

// methods
function handleUpdated() {
  if (props.oneOnOne.deleted_at) {
    toast.error('You cannot edit a note for an archived 1on1')
    return
  }

  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.privacy = props.privacy
  form.value.noteable_id = props.session.session_id
  form.value.noteable_type = 'session'

  nextTick(() => {
    if (note.value) {
      noteStore().patch(note.value.note_id, form.value, abortController, true)
    } else noteStore().post(form.value, abortController)
  })
}
function fetch() {
  if (props.note) {
    isLoadedOnce.value = true
    return
  }

  if (!isLoadedOnce.value) {
    const params: any = {
      noteable_id: props.session.session_id,
      noteable_type: 'session',
      privacy: props.privacy
    }

    if (props.privacy === NotePrivacy.Private) {
      params.created_by = authStore().user?.user_id
    }

    noteStore()
      .get({
        params,
        use_fetch_history: true
      })
      .then(() => {
        isLoadedOnce.value = true
      })
  }
}

watch(
  () => props.isVisible,
  () => {
    if (props.isVisible) {
      fetch()
    }
  },
  { immediate: true }
)
watch(
  () => note.value?.text,
  () => {
    form.value.text = note.value?.text
  },
  { immediate: true }
)
</script>
