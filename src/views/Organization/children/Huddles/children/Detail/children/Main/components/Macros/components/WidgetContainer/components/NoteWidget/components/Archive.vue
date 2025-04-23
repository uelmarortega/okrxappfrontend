<template>

  <div class="p-4" v-if="!isLoadedOnce">
    <LoaderPlaceholder />
  </div>
  <div v-else-if="sortedAndFilteredNotes.length > 0">
    <div class="p-4 pb-2 flex">
      <div class="font-semibold dark:text-black-400">Huddle Notes</div>
      <div class="ml-auto flex items-center"><input type="checkbox" v-model="isDeleteMultiple" class="rounded mr-2 dark:bg-black-600"
          v-tippy="'Multiple delete'">
        <button @click="deleteMultipleNotes" :disabled="selectedNotes.length <= 1" v-if="isDeleteMultiple"
          :class="selectedNotes.length <= 1 ? 'text-gray-500 dark:text-black-400' : 'text-red-500'">
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </button>
      </div>
    </div>

    <div class="h-full flex flex-col">
      <div class="grow">
        <div class="flex flex-col relative">
          <div class="grow relative">
            <PerfectScrollbar ref="scrollable" class="!absolute w-full !h-[70vh] p-4">
              <div v-for="note in sortedAndFilteredNotes" :key="note.note_id"
                class="border rounded-lg p-3 flex flex-col relative mb-2"
                :class="loadedNoteId == note.note_id ? 'border-blue-600 dark:border-white' : 'border-gray-200 dark:border-gray-600'">
                <div class="flex items-center mb-2">
                  <div class="mr-2 mt-3" v-if="isDeleteMultiple"><input type="checkbox" v-model="selectedNotes"
                      :value="note" class="rounded dark:bg-black-600"></div>
                  <div class="flex-grow truncate mt-3 dark:text-white"> {{ stripHTML(note.text) }}</div>
                  <div class="absolute top-0 left-2 text-base text-gray-500 space-x-4 mt-1 dark:text-black-400">
                    {{ dateNote(note) }}
                  </div>
                  <div class="absolute top-0 right-2 flex items-center space-x-4 mt-1">
                    <button @click="editNote(note)" class="text-gray-500 hover:text-gray-900 dark:text-black-400 dark:hover:text-white"
                      v-tippy="'View/edit note'">
                      <Fa :icon="['fal', 'pen']"></Fa>
                    </button>
                    <button @click="removeNote(note)" class="text-red-500 hover:text-red-900" v-tippy="'Delete note'">
                      <Fa :icon="['fal', 'trash-alt']"></Fa>
                    </button>
                  </div>
                </div>
              </div>

            </PerfectScrollbar>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <div class="absolute-center text-center">
      <div class="text-gray-500 mb-3">
        <Fa :icon="['fad', 'notes']" class="text-[50px] dark:text-black-400" />
      </div>
      <div>
        <div class="text-lg dark:text-black-400">No Huddle Notes</div>
        <div class="text-sm mt-1">
          <Button variant="light" size="sm" @click="addNote" class="dark:text-white dark:bg-black-600">
            Add Notes
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import Swal from 'sweetalert2'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// stores
import { noteStore } from '@/stores/note/note'
import { authStore } from '@/stores/auth'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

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
})

const emits = defineEmits(['setNewNote'])
const sortedAndFilteredNotes = computed(() => {
  // Get the entries from noteStore
  const entries = noteStore().entries;

  // Filter entries based on specified criteria
  const filteredEntries = entries.filter(i =>
    i.noteable_id == props.noteableId &&
    i.noteable_type == 'huddle' &&
    i.privacy == props.privacy &&
    (props.privacy === NotePrivacy.Private ? i.created_by == authStore().user?.user_id : true)
  );

  // Sort filtered entries by note_id in descending order
  const sortedEntries = filteredEntries.sort((a, b) => b.note_id - a.note_id);

  return sortedEntries;
});


const selectedNotes = ref([])
const isDeleteMultiple = ref(false)
const isLoadedOnce = ref(false)

// @ts-ignore
const loadedNoteId = computed(() => noteStore().noteLoadSelection?.note_id)

// Function to strip HTML tags
const stripHTML = (text: any) => {
  const temp = document.createElement('div');
  temp.innerHTML = text;
  return temp.textContent || temp.innerText || '';
};

const editNote = (note: any) => {
  // @ts-ignore
  noteStore().isKeepNoteArchiveExpanded = false
  //assigning active selected note to edit
  // @ts-ignore
  noteStore().noteActiveSelection = note
};

const dateNote = (note: any) => {
  var currentDate = new Date()
  var noteDate = new Date(note.updated_at)
  if (currentDate.getDate() == noteDate.getDate()) {
    return 'Today'
  } else if (currentDate.getDate() - 1 == noteDate.getDate()) {
    return 'Yesterday'
  } else {
    return new Date(note.created_at).toLocaleDateString()
  }
};

function addNote() {
  emits('setNewNote')
}

function removeNote(note: any) {
  Swal.fire({
    title: 'Delete Note',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, delete it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return noteStore().delete(note.note_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Deleted!', 'Note Deleted.', 'success')
    }
  })
}

function deleteMultipleNotes() {
  // @ts-ignore
  const ids = selectedNotes.value.map(note => note.note_id);
  Swal.fire({
    title: 'Delete Multiple Notes',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ffa953',
    confirmButtonText: 'Yes, delete it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return noteStore().bulkDestroy(ids, {}, null, true)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Deleted!', 'Notes Deleted.', 'success')
      selectedNotes.value = []
    }
  })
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

onMounted(() => {
  fetch()
})

</script>