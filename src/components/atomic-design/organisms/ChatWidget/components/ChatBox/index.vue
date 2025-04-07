<template>
  <div class="border-t dark:border-t-gray-600 p-3 bg-slate-200 dark:bg-black-700 flex">
    <div class="grow relative">
      <div class=" border-gray-400 ml-2 absolute z-50 right-1 bottom-0" v-if="fileStore().fileStatus === null">
          <!-- Existing buttons for text formatting -->
          <!-- Add Image Upload Button -->
          <input type="file" ref="imageInput" accept="image/*" class="hidden"  @change="onImageSelected" />
          <button class="text-md text-gray-700 dark:text-black-400 hover:text-indigo-700" @click.prevent="triggerImageUpload" >
            <Fa :icon="['fas', 'image']" />
          </button>
        </div>
      <BubbleRichTextEditor ref="bubbleRichTextEditor" v-model="form.message" :disabled="form.busy || fileStatusBusy"
        @keydown.enter="handleEnter" class="bg-white rounded dark:bg-black-600" :image="imageInput" />
    </div>
 
    <button @click="submit" class="px-4 active:ring-2 active:ring-blue-300" :disabled="fileStatusBusy">
      <Spinner color="purple" v-if="form.busy" />
      <Fa v-else :icon="['fas', 'paper-plane']" class="dark:text-black-400" />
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
const imageInput = ref<HTMLInputElement | null>(null);

const fileStatusBusy = computed(() => {
  return fileStore().fileStatus === 'uploading'
})

const triggerImageUpload = () => {
  imageInput.value?.click();
};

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

function onImageSelected() {
  const file = imageInput.value?.files?.[0];
  if (file) {
     bubbleRichTextEditor.value?.onImageUpload(file)
     if(imageInput.value){
      imageInput.value.value = ''
     }
  }

}


function focus() {
  bubbleRichTextEditor.value?.focus()
}

defineExpose({
  focus
})
</script>
