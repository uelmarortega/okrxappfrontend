<template>
  <div class="h-full flex flex-col bg-yellow-50">
    <div class="flex border-b items-center bg-yellow-50">
      <div class="flex items-center p-3">
        <div class="text-lg pr-3">
          <Fa :icon="['fad', 'notes']" />
        </div>
        <div>Keep Notes</div>
      </div>
      <div class="ml-auto flex items-center">

        <Select @change="handlePrivacyChange" v-model="privacy" :options="privacyOptions" size="sm" />
        <button class="p-3" @click="newNote" v-tippy="'New private note'" v-if="privacy == NotePrivacy.Private">
          <Fa :icon="['fas', 'plus']" />
        </button>
        <button class="p-3" @click="openArchive" v-tippy="'Archive private huddle note'"
          v-if="privacy == NotePrivacy.Private">
          <Fa :icon="['fas', 'archive']" />
        </button>
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow">

      <NoteWidget ref="noteWidget" :noteable-id="noteableId" :noteable-type="noteableType"
        :privacy="NotePrivacy.Private" :isVisible="privacy === NotePrivacy.Private" :isNewNote="isNewNote"
        @set-new-false="toggleNewNote" />

      <!-- <div class="absolute-center text-center">
        <div class="text-primary mb-3">
          <Fa :icon="['fad', 'notes']" class="text-[50px]" />
        </div>
        <div>
          <div class="text-lg">Keep Notes</div>
          <div class="text-sm mb-3">
            Simple yet powerful tool for jotting down important details and ideas.
          </div>
        </div>
      </div> -->

      <!-- <ChatWidget ref="chatWidget" :chatable-id="chatableId" :chatable-type="chatableType" /> -->
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, onMounted } from 'vue';
import Cookies from 'js-cookie'

// enums
import NotePrivacy from '@/enum/modules/note/NotePrivacy'

// common components
// import ChatWidget from '@/components/atomic-design/organisms/ChatWidget/index.vue'

import NoteWidget from '@/components/atomic-design/organisms/NoteWidget/index.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'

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

const privacyOptions = [
  { label: 'Private', value: NotePrivacy.Private },
  { label: 'Shared', value: NotePrivacy.Shared }
]

const privacy = ref<NotePrivacy>(NotePrivacy.Shared)
const isNewNote = ref(false)

function handlePrivacyChange() {
  setTimeout(() => {
    Cookies.set('note_privacy', privacy.value)
  }, 100);
}

function openArchive() {
  console.log("open archive::")
}

function newNote() {
  isNewNote.value = true
}

function toggleNewNote(data: boolean) {
  isNewNote.value = data
}

onMounted(() => {
  privacy.value = Cookies.get('note_privacy') as NotePrivacy || NotePrivacy.Shared
})

</script>