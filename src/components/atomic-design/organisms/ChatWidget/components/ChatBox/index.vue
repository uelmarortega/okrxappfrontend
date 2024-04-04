<template>
  <div class="border-t p-3 bg-slate-200 flex">
    <div class="grow">
      <BubbleRichTextEditor ref="bubbleRichTextEditor" v-model="form.message" :disabled="form.busy || fileStatusBusy"
        @keydown.enter="handleEnter" class="bg-white rounded" />
    </div>
    <button @click="submit" class="px-4 active:ring-2 active:ring-blue-300" :disabled="fileStatusBusy">
      <Spinner v-if="form.busy" />
      <Fa v-else :icon="['fas', 'paper-plane']" />{{ fileStatusBusy }}
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// stores
import { chatStore } from '@/stores/chat/chat'
import { fileStore } from '@/stores/file/file'

// common components
import BubbleRichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Bubble.vue'

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    chatable_id: null,
    chatable_type: null,
    message: null
  })
)
const bubbleRichTextEditor = ref<InstanceType<typeof BubbleRichTextEditor>>()

const fileStatusBusy = computed(() => {
  return fileStore().fileStatus === 'uploading'
})

const emits = defineEmits(['created'])

// methods
function handleEnter(evt: KeyboardEvent) {
  if (evt.key == 'Enter' && !(evt.ctrlKey || evt.shiftKey)) {
    submit()
  }
}
function submit() {
  form.value.chatable_id = props.chatableId
  form.value.chatable_type = props.chatableType
  console.log(form.value.message)

  if (form.value.message && !fileStatusBusy.value) {
    chatStore()
      .post(form.value)
      .then((data) => {
        form.value.reset()
        bubbleRichTextEditor.value?.focus()
        setTimeout(() => {
          emits('created', data)
        }, 200)
      })
  }
}
function focus() {
  bubbleRichTextEditor.value?.focus()
}

defineExpose({
  focus
})
</script>
