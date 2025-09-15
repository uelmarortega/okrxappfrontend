<!-- this modal selector is used to select multiple users -->
<template>
  <Modal ref="modal">
    <div class="w-[600px] bg-white rounded dark:bg-black-700">
      <div class="flex px-4 py-4">
        <div>
          <h3 class="text-2xl font-bold dark:text-white">Edit Message</h3>
        </div>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
      </div>
      <div>
        <div class="p-4">
          <BubbleRichTextEditor
            v-model="form.message"
            @keydown.enter.exact.prevent="submit"
            class="bg-gray-200 rounded dark:!bg-black-600"
          />
        </div>
        <div class="flex mt-5 p-3 border-t dark:border-t-gray-600">
          <div class="ml-auto">
            <button class="mr-5 dark:text-black-400" @click="hide">Cancel</button>
            <Button :disabled="form.busy" @click="submit" variant="primary">
              <div class="flex items-center">
                <Spinner color="purple" v-if="form.busy" class="mr-2" />
                Save
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import type { Chat } from '@/types/Chat/Chat'
import BubbleRichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Bubble.vue'
import { chatStore } from '@/stores/chat/chat'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// state
const modal = ref<typeof Modal>()
const form = ref<Form>(
  new Form({
    message: null
  })
)

// methods
function submit() {
  chatStore().patch(props.chat.chat_id, form.value)
  hide()
}
function show() {
  form.value.message = props.chat.message
  if (modal.value) {
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>
