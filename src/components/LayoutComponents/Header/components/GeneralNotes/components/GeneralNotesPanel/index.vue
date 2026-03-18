<template>
  <Teleport to="body">
    <div v-if="isRendered" class="fixed inset-0 z-[2000] shadow-xl" :class="{ 'bg-neutral-500/50': onClick }">
      <div class="absolute top-0 right-0 z-[2001] flex h-full w-[400px] max-w-full flex-col bg-white dark:bg-black-700"
        ref="notificationPanel" :class="[{ 'dismiss': !onClick }, { 'selected': onClick }]">
        <div class="p-4 border-b-2 dark:border-b-gray-600 dark:border-b">
          <span class="font-bold dark:text-white">Keep Notes</span>
          <Fa :icon="['fal', 'times']"
            class="text-gray-600 cursor-pointer float-right hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click="onClick = false" />
        </div>
        <div>
          <NotableTypeToggle :filter="filter" />
        </div>
        <div>
          <PrivacyOptions @update-privacy="handlePrivacyUpdate" />
        </div>
        <div class="mb-3">
          <Search :query="query" />
        </div>

        <div ref="scrollbar" class="overflow-y-auto flex-1 pb-3">
          <div v-if="isChecked">
            <div v-if="hasKeepNotes">
              <div v-for="note in noteList" :key="note.note_id">
                <HuddleNotes :note="note" v-if="note.noteable_type === 'huddle'" @generalNotesClose="onClick = false" />
                <OneOnOneNotes :note="note" v-if="note.session && note.session.sessionable_type === 'one_on_one'"
                  @generalNotesClose="onClick = false" />
                <WinWinReportNotes :note="note" v-if="note.noteable_type === 'win_win_report'" />
              </div>
              <LoaderPlaceholder v-if="!isLoaded" class="p-5" />
            </div>
            <div class="p-4" v-else>
              <span class="text-gray-600 text-[14px] dark:text-black-400">No Notes</span>
            </div>
          </div>
          <div v-else>
            <LoaderPlaceholder class="p-5" />
          </div>
        </div>



      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
//npm
import { ref, computed, watch, onUpdated, onBeforeUnmount } from 'vue';
import { useInfiniteScroll, onClickOutside } from '@vueuse/core'
//atom component
import LoaderPlaceholder from '@/components/LayoutComponents/Header/components/Notification/components/LoaderPlaceHolder.vue';
//related components
import PrivacyOptions from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/PrivacyOptions.vue'
import NotableTypeToggle from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/NoteableTypeToggle.vue'
import Search from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/Search.vue'
import HuddleNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/HuddleNotes.vue'
import OneOnOneNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/OneOnOneNotes.vue'
import WinWinReportNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/WinWinNotes.vue'
//store
import { noteStore } from '@/stores/note/note';
//composable
import useMerge from '@/composables/utils/useMerge'

const scrollbar = ref<HTMLElement | null>(null)
const notificationPanel = ref(null)
const isLoaded = ref(false)
const isChecked = ref(false)
const onClick = ref(false)
const isRendered = ref(false)
const noteList = ref<any>([])
const meta: any = ref(null)
const noteableType = ref(['huddle', 'session', 'win_win_report'])
const ANIMATION_DURATION_MS = 300
let dismissTimeout: number | undefined

const hasKeepNotes = computed(() => {
  return noteStore().entries.length > 0
})

const filter = ref({
  showHuddles: true,
  showOneOnOnes: true,
  showWinWinReports: true,
})


useInfiniteScroll(
  scrollbar,
  () => {
    if (isLoaded.value && (meta.value.current_page && meta.value.current_page <= meta.value.last_page)) {
      fetch(meta.value.current_page + 1)
    }
  },
  { distance: 10 }
)


const query = ref<any>({
  search: '',
  auth_have_access: true,
  eager_loads: ['noteable', 'creator.profile'],
  noteableType: noteableType.value,
  exclude_text_empty: true,
  order_by: 'id',
  order_direction: 'desc',
})

async function fetch(page?: number) {

  isLoaded.value = false;
  try {
    const data = await noteStore().get({ params: { ...query.value, page } });
    meta.value = data.meta;
    noteList.value = noteList.value.length ? useMerge().mergeEntries(noteList.value, data.data, 'note_id') : data.data;
  } finally {
    isLoaded.value = true;
    isChecked.value = true;
  }
}

const handlePrivacyUpdate = (privacy: string) => {
  noteList.value = []

  if (privacy === '') {
    query.value = {
      search: '',
      auth_have_access: true,
      noteableType: noteableType.value.length > 0 ? noteableType.value : ['none'],
      eager_loads: ['noteable', 'creator.profile'],
      exclude_text_empty: true,
      order_by: 'id',
      order_direction: 'desc',
    }

  } else {
    if (privacy === 'private') {
      query.value.privacy = 'private'
    } else if (privacy === 'shared') {
      query.value.privacy = 'shared'
    }
  }
  fetch()
}

onClickOutside(notificationPanel, () => {
  onClick.value = false
})


function generalNotesShow() {
  if (noteList.value.length === 0) {
    fetch()
  }
  isChecked.value = true
  onClick.value = !onClick.value
}

const updateNoteableType = (type: string, value: boolean) => {
  noteList.value = []
  meta.value = null

  if (!value) {
    noteableType.value = noteableType.value.filter(item => item !== type);
  } else if (!noteableType.value.includes(type)) {
    noteableType.value.push(type);
  }
  query.value.noteableType = noteableType.value.length ? noteableType.value : ['none'];
  noteList.value = [];
  fetch();
};

defineExpose({
  generalNotesShow
})



watch(() => filter.value.showHuddles, (value) => updateNoteableType('huddle', value));
watch(() => filter.value.showOneOnOnes, (value) => updateNoteableType('session', value));
watch(() => filter.value.showWinWinReports, (value) => updateNoteableType('win_win_report', value));

watch(() => query.value.search, () => {
  noteList.value = []
  meta.value = null
  fetch()
})
let setVisibleTimeout: any = null
watch(() => onClick.value, () => {
  clearTimeout(setVisibleTimeout)
  if (onClick.value) {
    isVisible.value = true
  } else {
    setVisibleTimeout = setTimeout(() => {
      isVisible.value = false
    }, 300);
  }
})

onUpdated(() => {
  if (scrollbar.value?.offsetHeight === scrollbar.value?.scrollHeight && meta.value && meta.value.current_page < meta.value.last_page) {
    fetch(meta.value.current_page + 1)
  }
})

watch(() => onClick.value, (isOpen) => {
  if (dismissTimeout) {
    window.clearTimeout(dismissTimeout)
    dismissTimeout = undefined
  }

  if (isOpen) {
    isRendered.value = true
    return
  }

  dismissTimeout = window.setTimeout(() => {
    isRendered.value = false
    dismissTimeout = undefined
  }, ANIMATION_DURATION_MS)
}, { immediate: true })

onBeforeUnmount(() => {
  if (dismissTimeout) {
    window.clearTimeout(dismissTimeout)
  }
})

</script>
<style lang="scss" scoped>
.loading-indicator {
  position: absolute;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  background-color: hsla(0, 0%, 100%, 0.3);

  .spinner {
    position: absolute;
    width: 300px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

::-webkit-scrollbar {
  width: 7px;
  /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent;
  /* Color of the tracking area */
}

::-webkit-scrollbar-track:hover {
  background: #f1f1f1;
  /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  /* Color of the scroll thumb */
  border-radius: 5px;
  /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f;
  /* Color of the thumb on hover */

}

.selected {
  animation: slide-in 0.3s forwards;
  -webkit-animation: slide-in 0.3s forwards;
}

.dismiss {
  animation: slide-out 0.3s forwards;
  -webkit-animation: slide-out 0.3s forwards;
}

@keyframes slide-in {
  0% {
    -webkit-transform: translateX(100%);
  }

  100% {
    -webkit-transform: translateX(0%);
  }
}

@-webkit-keyframes slide-in {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(0%);
  }
}

@keyframes slide-out {
  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(100%);
  }
}

@-webkit-keyframes slide-out {
  0% {
    -webkit-transform: translateX(0%);
  }

  100% {
    -webkit-transform: translateX(100%);
  }
}
</style>
