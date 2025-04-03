<template>
  <div class="border-t p-3 bg-slate-200 flex relative dark:bg-black-900 dark:border-t-gray-600">
    <!-- Input Field -->
    <input v-model="form.message" :disabled="isBusy" @keydown.enter="handleEnter" type="text" placeholder="Ask me anything..."
      class="w-full pr-10 py-2 border border-gray-300 rounded focus:outline-none placeholder-gray-400 text-base dark:bg-black-600 dark:text-white dark:border-gray-600" />

    <!-- Send Button Icon -->
    <button :disabled="isBusy" @click="submit" class="absolute inset-y-0 right-5 flex items-center text-white rounded focus:outline-none"
      v-tippy="'Submit'">
      <Spinner color="purple" v-if="isBusy" />
      <span v-else
        class="bg-primary p-1 px-2 rounded hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
        <Fa :icon="['fas', 'paper-plane']" />
      </span>
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// stores
import { chatStore } from '@/stores/chat/chat'

// common components
import BubbleRichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Bubble.vue'
import CompletionStatus from '@/enum/modules/ai/CompletionStatus';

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

const emits = defineEmits(['created'])

// states
const form = ref<Form>(
  new Form({
    chatable_id: null,
    chatable_type: null,
    message: null
  })
)
const bubbleRichTextEditor = ref<InstanceType<typeof BubbleRichTextEditor>>()

// computed
const isBusy = computed(() => form.value.busy || chatStore().entries.find(i => i.completion_status == CompletionStatus.InProgress) != null)

// methods
function handleEnter(evt: KeyboardEvent) {
  if (evt.key == 'Enter' && !(evt.ctrlKey || evt.shiftKey)) {
    submit()
  }
}
function submit() {
  form.value.chatable_id = props.chatableId
  form.value.chatable_type = props.chatableType

  if (form.value.message) {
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
