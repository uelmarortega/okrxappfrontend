<template>
  <div class="h-full flex flex-col bg-yellow-50">
    <div class="flex border-b items-center bg-yellow-50">
      <div class="flex items-center p-3">
        <div class="text-lg pr-3">
          <Fa :icon="['fad', 'notes']" />
        </div>
        <div>Keep Notes</div>
        <div class="ml-1">
          <Fa v-tippy="'Huddle notes are for private use only'" class="text-gray-400" :icon="['fa', 'info-circle']" />
        </div>
      </div>
      <div class="ml-auto flex items-center">

        <!-- <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" /> -->
        <button class="p-3" @click="newNote" v-tippy="'New private note'">
          <Fa :icon="['fas', 'plus']" />
        </button>
        <button class="p-3" @click="openArchive" v-tippy="'Archive notes'"
          :class="[{ 'text-primary': isKeepNoteArchiveExpanded }]">
          <Fa :icon="['fas', 'archive']" />
        </button>
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow">
      <Archive v-if="isKeepNoteArchiveExpanded" @set-new-note="newNote()" :noteable-id="noteableId"
        :noteable-type="noteableType" :privacy="NotePrivacy.Private" />
      <NoteWidget ref="noteWidget" :noteable-id="noteableId" :noteable-type="noteableType"
        :privacy="NotePrivacy.Private" :isVisible="privacy === NotePrivacy.Private" :isNewNote="isNewNote"
        @set-new-false="toggleNewNote" v-else />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted, computed } from 'vue';
import Cookies from 'js-cookie'

// store
import { noteStore } from '@/stores/note/note';

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import NoteWidget from '@/components/atomic-design/organisms/NoteWidget/index.vue'
import Archive from './components/Archive.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
// import Select from '@/components/atomic-design/atoms/Select.vue'

defineProps({
  noteableId: {
    type: Number,
    required: true
  },
  noteableType: {
    type: String,
    required: true
  }
})

// const privacyOptions = [
//   { label: 'Private', value: NotePrivacy.Private },
//   // { label: 'Shared', value: NotePrivacy.Shared }
// ]

const privacy = ref<NotePrivacy>(NotePrivacy.Private)
const isNewNote = ref(false)

// @ts-ignore
const isKeepNoteArchiveExpanded = computed(() => noteStore().isKeepNoteArchiveExpanded)
// function handlePrivacyChange() {
//   setTimeout(() => {
//     Cookies.set('note_privacy', privacy.value)
//   }, 100);
// }

function openArchive() {
  // @ts-ignore
  noteStore().toggleKeepNoteArchive()
}

function newNote() {
  isNewNote.value = true

  // @ts-ignore
  noteStore().isKeepNoteArchiveExpanded = false
}

function toggleNewNote(data: boolean) {
  isNewNote.value = data
}

onMounted(() => {
  privacy.value = Cookies.get('note_privacy') as NotePrivacy || NotePrivacy.Private
})


// watch(
//   () => props.session,
//   () => {
//     if (props.session)
//       noteStore().listen(props.session?.session_id || 0, 'session')
//   },
//   { immediate: true }
// )
</script>