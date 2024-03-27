<template>
  <pre>noteable_id:: {{ noteableId }} </pre>
  <pre>noteable_type:: {{ noteableType }} </pre>
  <pre>last note {{ note }}</pre>
  <pre>cookiess {{ Cookies.get('last_huddle_note_id') }}</pre>
  <pre>{{ isNewNote }} </pre>
  <div class="p-4" v-if="!isLoadedOnce">
    <LoaderPlaceholder />
  </div>
  <RickTextEditor v-else :debounce="1000" @change="handleUpdated" v-model="form.text" class="h-full" emptyLabel>
    <template #prependToolbar>
      <div v-if="form.busy" class="flex mr-5 items-center">
        <Spinner class="mr-2" />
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
import { ref, type PropType, nextTick, watch, computed, onMounted } from 'vue'
import Cookies from 'js-cookie'

// stores
import { noteStore } from '@/stores/note/note'
import { authStore } from '@/stores/auth'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import RickTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  noteableId: {
    type: Number,
    required: true
  },
  noteableType: {
    type: String,
    required: true
  },
  privacy: {
    type: String as PropType<NotePrivacy>,
    required: true
  },
  isVisible: {
    type: Boolean
  },
  isNewNote: {
    type: Boolean
  },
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
const noteId = ref(null)
const emits = defineEmits(['setNewFalse'])
// computed
const note = computed(() =>
  noteStore().entries.find(
    (i) =>
      // @ts-ignore
      i.note_id == Cookies.get('last_huddle_note_id') || noteId.value &&
      i.noteable_id == props.noteableId &&
      i.noteable_type == 'huddle' &&
      i.privacy == props.privacy &&
      (props.privacy === NotePrivacy.Private ? i.created_by == authStore().user?.user_id : true)
  )
)

// methods
function handleUpdated() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.privacy = props.privacy

  if (props.isNewNote) {
    // Set noteable_id and noteable_type
    form.value.noteable_id = props.noteableId
    form.value.noteable_type = 'huddle'

    // Post the new note
    noteStore().post(form.value, abortController).then((data: any) => {
      Cookies.set('last_huddle_note_id', data.note_id)
      noteId.value = data.note_id
      emits('setNewFalse', false)
    })
  } else {
    // If it's not a new note, update the existing note
    if (note.value) {
      form.value.noteable_id = props.noteableId
      form.value.noteable_type = 'huddle'
      noteStore().patch(note.value.note_id, form.value, abortController, true)
      emits('setNewFalse', false)
    }
  }
}


function fetch() {
  if (!isLoadedOnce.value) {
    const params: any = {
      noteable_id: props.noteableId,
      noteable_type: `${props.noteableType}`,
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

watch(() => props.isNewNote, (newValue) => {
  if (newValue) {
    form.value.reset() // Reset the form
    console.log("reset here", form.value)
  }
})

</script>