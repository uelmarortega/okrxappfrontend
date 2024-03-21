<template>

  <pre>{{ isNewNote }}</pre>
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

const newNoteForm = ref(
  new Form({
    noteable_id: null,
    noteable_type: null,
    text: null,
    privacy: null
  })
)

const isLoadedOnce = ref(false)
const incrementalId = ref(0)
const emits = defineEmits(['setNewFalse'])

// computed
const note = computed(() =>
  noteStore().entries.find(
    (i) =>
      i.noteable_id == Cookies.get('note_huddle_noteable_id') || props.noteableId &&
      i.noteable_type == 'huddle-retention' &&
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
  // @ts-ignore
  form.value.noteable_id = Cookies.get('note_huddle_noteable_id') || props.noteableId
  form.value.noteable_type = `${props.noteableType}-retention`

  nextTick(() => {
    if (note.value) {
      noteStore().patch(note.value.note_id, form.value, abortController, true)

      //save latest update note_id to cookie
      // setTimeout(() => {
      //   // @ts-ignore
      //   Cookies.set('note_id', note.value?.note_id)
      // }, 100);

    } else
      noteStore().post(form.value, abortController).then((data) => {
        console.log("data created:::", data)
      })
  })
}

function fetch() {
  if (!isLoadedOnce.value) {
    const params: any = {
      // @ts-ignore
      noteable_id: props.noteableId,
      noteable_type: `${props.noteableType}-retention`,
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

watch(() => props.isNewNote, () => {
  if (props.isNewNote) {
    if (abortController) {
      abortController.abort()
    }
    abortController = new AbortController()

    // Increment the counter for unique noteable ID
    incrementalId.value++
    form.value.text = ''
    newNoteForm.value.text = ''
    newNoteForm.value.privacy = props.privacy
    newNoteForm.value.noteable_id = `${props.noteableId}${incrementalId.value}` // Concatenate with incremental ID
    newNoteForm.value.noteable_type = `${props.noteableType}-retention`

    nextTick(() => {
      noteStore().post(form.value, abortController).then((data) => {
        console.log("data created in watch:::", data)

        emits('setNewFalse', false)
        setTimeout(() => {
          Cookies.set('note_huddle_noteable_id', data.noteable_id)
          // Cookies.set('note_huddle_noteable_id', data.noteable_id)
        }, 100);
      }).catch(() => {
        emits('setNewFalse', false)
      })
    })
  }
}, { deep: true, immediate: false })

// onMounted(() => {
//   form.value.note_id = Cookies.get('note_id')
//   form.value.note_id = Cookies.get('note_huddle_noteable_id')
// })


</script>