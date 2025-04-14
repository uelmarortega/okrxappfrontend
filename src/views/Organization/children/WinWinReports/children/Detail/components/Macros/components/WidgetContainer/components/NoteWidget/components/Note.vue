<template>
  <div class="p-4" v-if="!isLoadedOnce">
    <LoaderPlaceholder />
  </div>
  <RickTextEditor v-else :debounce="1000" @change="handleUpdated" v-model="form.text" class="h-full dark:bg-black-600 dark:text-white" emptyLabel
    :autoScroll="route.name != 'win_win_report.export_preview' ? true : undefined" disableToolbarCode>
    <template #prependToolbar>
      <div v-if="form.busy" class="flex mr-1 items-center">
        <Spinner color="purple" />
      </div>
    </template>
    <template #appendToolbar>

      <slot name="appendToolbar" />

    </template>
  </RickTextEditor>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, nextTick, watch, computed } from 'vue'
import { Spinner } from 'flowbite-vue'
import { useRoute } from 'vue-router'

// stores
import { noteStore } from '@/stores/note/note'
import { authStore } from '@/stores/auth'

// common components
import RickTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import NotePrivacy from '@/enum/modules/note/NotePrivacy'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  noteableId: {
    type: Number,
    required: true
  },
  privacy: {
    type: String as PropType<NotePrivacy>,
    required: true
  },
  isVisible: {
    type: Boolean
  },
})

let abortController: AbortController

// states
const route = useRoute()
const form = ref(
  new Form({
    noteable_id: null,
    noteable_type: null,
    text: null,
    privacy: null
  })
)
const isLoadedOnce = ref(false)

// computed
const note = computed(() =>
 noteStore().entries.find(
    (i) =>
      i.noteable_id == props.noteableId &&
      i.noteable_type == 'win_win_report' &&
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
  form.value.noteable_id = props.noteableId
  //form.value.noteable_type = 'session'
  form.value.noteable_type = 'win_win_report'

  nextTick(() => {
    if (note.value) {
      noteStore().patch(note.value.note_id, form.value, abortController, true)
    } else
      noteStore().post(form.value, abortController)
  })
}
function fetch() {
  if (!isLoadedOnce.value) {
    const params: any = {
      noteable_id: props.noteableId,
      noteable_type: 'win_win_report',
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
</script>
