<template>
  <div class="h-full flex flex-col bg-yellow-50 dark:bg-black-600">
    <div class="flex border-b items-center bg-yellow-50 dark:bg-black-600 dark:border-b-gray-600 dark:text-white">
      <div class="flex items-center p-3">
        <div class="text-lg pr-3">
          <Fa :icon="['fad', 'notes']" />
        </div>
        <div>Keep Notes</div>
        <div class="ml-1">
          <Fa v-tippy="`Shared notes are for the team. </br> Private notes are for your own use.`" class="text-gray-400"
            :icon="['fa', 'info-circle']" />
        </div>
      </div>
      <div class="ml-auto flex items-center">

        <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" class="w-[7rem]" />
        <button class="p-3 dark:text-black-400 dark:hover:text-white" @click="newNote" v-tippy="'New private note'" v-if="privacy == NotePrivacy.Private">
          <Fa :icon="['fas', 'plus']" />
        </button>
        <button class="p-3 dark:text-black-400" @click="openArchive" v-tippy="'Archive notes are for private use only'"
          v-if="privacy == NotePrivacy.Private" :class="[{ 'text-primary dark:text-white': isKeepNoteArchiveExpanded }]">
          <Fa :icon="['fas', 'bars']" />
        </button>
        <button class="p-3 dark:text-black-400 dark:hover:text-white" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow">
      <Archive v-if="isKeepNoteArchiveExpanded && privacy === NotePrivacy.Private" @set-new-note="newNote()"
        :noteable-id="noteableId" :noteable-type="noteableType" :privacy="NotePrivacy.Private" />
      <NoteWidget :key="noteableId + 'private'" ref="noteWidget" :noteable-id="noteableId" :noteable-type="noteableType"
        :privacy="privacy" :isNewNote="isNewNote" @set-new-false="toggleNewNote" v-else />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted, computed, watch } from 'vue';
import Cookies from 'js-cookie'

// store
import { noteStore } from '@/stores/note/note';

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
import NoteWidget from '@/components/atomic-design/organisms/NoteWidget/index.vue'
import Archive from './components/Archive.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

const props = defineProps({
  noteableId: {
    type: Number,
    required: true
  },
  noteableType: {
    type: String,
    required: true
  },
  huddleId: {
    type: Number,
    required: true
  }
})

const privacyOptions = [
  { label: 'Private', value: NotePrivacy.Private },
  { label: 'Shared', value: NotePrivacy.Shared }
]

const privacy = ref<NotePrivacy>(NotePrivacy.Shared)
const isNewNote = ref(false)

// @ts-ignore
const isKeepNoteArchiveExpanded = computed(() => noteStore().isKeepNoteArchiveExpanded)
function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_huddle_privacy', privacy.value)
  }, 100);
}

function openArchive() {
  // @ts-ignore
  isNewNote.value = false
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
  privacy.value = Cookies.get('note_huddle_privacy') as NotePrivacy || NotePrivacy.Shared
})


watch(
  () => props.huddleId,
  () => {
    if (props.huddleId)
      noteStore().listen(props.huddleId || 0, 'huddle')
  },
  { immediate: true }
)
</script>