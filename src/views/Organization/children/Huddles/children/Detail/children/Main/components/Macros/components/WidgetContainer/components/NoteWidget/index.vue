<template>
  <div class="h-full flex flex-col bg-yellow-50">
    <div class="flex border-b items-center bg-yellow-50">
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

        <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
        <button class="p-3" @click="newNote" v-tippy="'New private note'" v-if="privacy == NotePrivacy.Private">
          <Fa :icon="['fas', 'plus']" />
        </button>
        <button class="p-3" @click="openArchive" v-tippy="'Archive notes are for private use only'"
          v-if="privacy == NotePrivacy.Private" :class="[{ 'text-primary': isKeepNoteArchiveExpanded }]">
          <Fa :icon="['fas', 'archive']" />
        </button>
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow">
      <PerfectScrollbar class="flex flex-col max-h-[800px] pr-1 scrollbar" :options="{ wheelPropagation: false }">
        <Archive v-if="isKeepNoteArchiveExpanded && privacy === NotePrivacy.Private" @set-new-note="newNote()"
          :noteable-id="noteableId" :noteable-type="noteableType" :privacy="NotePrivacy.Private" />
        <NoteWidget :key="noteableId + 'private'" ref="noteWidget" :noteable-id="noteableId"
          :noteable-type="noteableType" :privacy="privacy" :isNewNote="isNewNote" @set-new-false="toggleNewNote"
          v-else />
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted, computed, watch } from 'vue';
import Cookies from 'js-cookie'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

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

const privacy = ref<NotePrivacy>(NotePrivacy.Private)
const isNewNote = ref(false)

// @ts-ignore
const isKeepNoteArchiveExpanded = computed(() => noteStore().isKeepNoteArchiveExpanded)
function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_privacy', 'shared') // always set the cookies to shared
  }, 100);
}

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
  privacy.value = Cookies.get('note_privacy') as NotePrivacy || NotePrivacy.Shared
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