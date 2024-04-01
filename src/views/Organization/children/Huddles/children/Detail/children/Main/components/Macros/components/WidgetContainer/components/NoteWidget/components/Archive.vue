<template>
  <div v-if="sortedNotes.length > 0">
    <div class="p-4 pb-2 flex">
      <div class="font-semibold">Huddle Archive Notes</div>
      <div class="ml-auto"><input type="checkbox" v-model="isDeleteMultiple" class="rounded"></div>
    </div>
    <PerfectScrollbar class="flex flex-col h-[720px] p-4">
      <div>
        <div v-for="note in sortedNotes" :key="note.note_id" class="border rounded-lg p-3 flex flex-col relative mb-2"
          :class="loadedNoteId == note.note_id ? 'border-blue-600' : 'border-gray-200'">
          <div class="flex items-center mb-2">
            <div class="mr-2 mt-3" v-if="isDeleteMultiple"><input type="checkbox" v-model="selectedNotes" :value="note"
                class="rounded"></div>
            <div class="flex-grow truncate mt-3"> {{ stripHTML(note.text) }}</div>
            <div class="absolute top-0 right-2 flex items-center space-x-4 mt-1">
              <button @click="editNote(note)" class="text-gray-500 hover:text-gray-900" v-tippy="'view/edit note'">
                <Fa :icon="['fal', 'pen']"></Fa>
              </button>
              <button @click="removeNote(note)" class="text-red-500 hover:text-red-900" v-tippy="'delete note'">
                <Fa :icon="['fal', 'trash-alt']"></Fa>
              </button>
            </div>
          </div>
        </div>
      </div>
    </PerfectScrollbar>
    <div class="pl-4 mt-4">
      <Button variant="danger" size="sm" @click="deleteMultipleNotes" :disabled="selectedNotes.length <= 1">Delete
        Multiple Notes</Button>
    </div>
  </div>
  <div v-else>
    <div class="absolute-center text-center">
      <div class="text-gray-500 mb-3">
        <Fa :icon="['fad', 'notes']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg">No Huddle Notes</div>
        <div class="text-sm mt-1">
          <Button variant="light" size="sm" @click="addNote">
            Add Notes
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'
import Swal from 'sweetalert2'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// stores
import { noteStore } from '@/stores/note/note'
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

const emits = defineEmits(['setNewNote'])
const sortedNotes = computed(() => noteStore().entries.slice().sort((a, b) => b.note_id - a.note_id))
const selectedNotes = ref([])
const isDeleteMultiple = ref(false)
// @ts-ignore
const loadedNoteId = computed(() => huddleStore().noteLoadSelection?.note_id)

// Function to strip HTML tags
const stripHTML = (text: any) => {
  const temp = document.createElement('div');
  temp.innerHTML = text;
  return temp.textContent || temp.innerText || '';
};

const editNote = (note: any) => {
  huddleStore().isKeepNoteArchiveExpanded = false
  //assigning active selected note to edit
  huddleStore().noteActiveSelection = note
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
    title: 'Delete Multiple Note',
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
</script>