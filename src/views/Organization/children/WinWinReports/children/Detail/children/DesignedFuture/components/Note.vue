<template>
  <div>
    <Default v-if="isLoaded" class="border bg-gray-50 rounded hover:shadow-md dark:border-gray-600 dark:bg-black-600 dark:text-white" ref="editor" :label="title"
      :debounce="1000" @change="handleUpdated" v-model="form.text">
      <template #prependToolbar>
        <div v-if="form.busy" class="flex mr-5 items-center">
          <Spinner color="purple" class="mr-2" />
          Saving...
        </div>
      </template>
    </Default>
    <LoaderPlaceholder v-else />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

// stores
import { noteStore } from '@/stores/note/note';

// common components
import Default from '@/components/atomic-design/atoms/RichTextEditor/Default.vue';
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

// refs
const form = ref(new Form({
  noteable_id: null,
  noteable_type: null,
  title: null,
  text: null
}))
const isLoaded = ref(false)

// computed
const note = computed(() => noteStore().entries.find(i => i.noteable_id === props.winWinReport.win_win_report_id && i.noteable_type === `win_win_report-${props.type}`))

// functions
function handleUpdated() {
  form.value.noteable_id = props.winWinReport.win_win_report_id
  form.value.noteable_type = `win_win_report-${props.type}`
  form.value.title = '3 Year Career Goal'

  noteStore().post(form.value)
    .then(() => {
      // 
    })
}
function fetch() {
  const params: any = {
    noteable_id: props.winWinReport.win_win_report_id,
    noteable_type: `win_win_report-${props.type}`,
  }

  noteStore()
    .get({
      params,
      use_fetch_history: true
    })
    .then(() => {
      isLoaded.value = true
    })
}

watch(() => props.winWinReport.win_win_report_id, () => {
  noteStore().listen(props.winWinReport.win_win_report_id, `win_win_report-${props.type}`)
    .then(() => {
      fetch()
    })
}, { immediate: true })
watch(() => note.value?.text, () => {
  if (note.value) {
    form.value.text = note.value.text
  }
}, { immediate: true })
</script>