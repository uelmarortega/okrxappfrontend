<template>
  <PerfectScrollbar class="flex flex-col h-[720px] pr-1 scrollbar" :options="{ wheelPropagation: false }">
    <div class="p-4" v-if="!isLoadedOnce">
      <LoaderPlaceholder />
    </div>
    <RickTextEditor v-else :debounce="1000" @change="handleUpdated" v-model="form.text" class="h-full" emptyLabel>
      <template #prependToolbar>
        <div v-if="form.busy" class="flex mr-1 items-center">
          <Spinner />
        </div>
      </template>
      <template #appendToolbar>
        <slot name="appendToolbar" />
      </template>
    </RickTextEditor>
  </PerfectScrollbar>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, watch, computed } from 'vue'
import { Spinner } from 'flowbite-vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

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
    privacy: null,
    new_note: false,
  })
)

const isLoadedOnce = ref(false)
const emits = defineEmits(['setNewFalse'])
const noteSelection = ref(null)


const note = computed(() => {
  const entries = noteStore().entries;

  // Filter entries based on specified criteria
  const filteredEntries = entries.filter(i =>
    i.noteable_id == props.noteableId &&
    i.noteable_type == 'huddle' &&
    i.privacy == props.privacy &&
    (props.privacy === NotePrivacy.Private ? i.created_by == authStore().user?.user_id : true)
  );

  // Sort filtered entries by updated_at timestamp in descending order
  const sortedEntries = filteredEntries.sort((a, b) => {
    //  @ts-ignore 
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  // Return the first entry after sorting
  return sortedEntries.length > 0 ? sortedEntries[0] : null;
});

// methods
function handleUpdated() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.privacy = props.privacy

  if (props.isNewNote || !note.value) {
    // Set noteable_id and noteable_type
    form.value.noteable_id = props.noteableId
    form.value.noteable_type = 'huddle'
    form.value.new_note = true
    form.value.privacy = props.privacy

    // Post the new note
    noteStore().post(form.value, abortController).then(() => {
      emits('setNewFalse', false)
    })
  } else {
    // If it's not a new note, update the existing note
    if (note.value) {
      form.value.noteable_id = props.noteableId
      form.value.noteable_type = 'huddle'
      form.value.new_note = false
      form.value.privacy = props.privacy
      // @ts-ignore

      const noteUpdatableId = noteSelection.value && props.privacy === NotePrivacy.Private ? noteSelection.value?.note_id : note.value.note_id
      noteStore().patch(noteUpdatableId, form.value, abortController, false)
      emits('setNewFalse', false)
    }
  }
}


function fetch() {
  if (!isLoadedOnce.value) {
    const params: any = {
      noteable_id: props.noteableId,
      noteable_type: 'huddle',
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
  () => props.privacy,
  () => {
    if (props.privacy) {
      fetch()
    }
  },
  { immediate: true }
)

watch(
  () => note.value?.text,
  () => {
    // @ts-ignore
    form.value.text = note.value?.text
    // @ts-ignore
    noteStore().noteLoadSelection = note.value
  },
  { immediate: true }
)

watch(
  // @ts-ignore
  () => noteStore().noteActiveSelection,
  (val) => {
    if (props.privacy === NotePrivacy.Private) {
      // @ts-ignore
      form.value.text = val?.text
    }
    // @ts-ignore
    noteSelection.value = val
  },
  { immediate: true }
)

watch(
  // @ts-ignore
  () => noteStore().isKeepNoteArchiveExpanded,
  () => {
    // @ts-ignore
    const noteIdExists = noteStore().entries.some(entry => entry.note_id === noteStore().noteActiveSelection?.note_id);

    if (noteIdExists && props.privacy === NotePrivacy.Private) {
      // @ts-ignore
      form.value.text = noteStore().noteActiveSelection?.text
    } else {
      form.value.text = note.value?.text
    }
  },
  { immediate: true }
)


watch(() => props.isNewNote, (newValue) => {
  if (newValue) {
    form.value.reset()
  }
}, { immediate: true })

</script>