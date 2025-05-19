<template>
  <div
    v-if="editor"
    class="flex flex-col relative dark:bg-black-600 dark:text-white dark:border dark:border-gray-600"
    :class="{ 'ring-2 ring-blue-300 shadow-sm': isFocused }"
  >
    <bubble-menu :editor="editor" :tippy-options="{ duration: 100 }" v-if="editor">
      <div class="flex gap-x-5 border-gray-400 ml-2">
        <button
          :class="{ '!text-primary dark:text-white': editor.isActive('bold') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleBold().run()"
        >
          <Fa :icon="['fas', 'b']" />
        </button>
        <button
          :class="{ '!text-primary dark:text-white': editor.isActive('italic') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleItalic().run()"
        >
          <Fa :icon="['fas', 'italic']" />
        </button>
        <button
          :class="{ '!text-primary dark:text-white': editor.isActive('underline') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleUnderline().run()"
        >
          <Fa :icon="['fas', 'underline']" />
        </button>
        <button
          :class="{ '!text-primary dark:text-white': editor.isActive('strike') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleStrike().run()"
        >
          <Fa :icon="['fas', 'strikethrough']" />
        </button>
        <button
          :class="{ '!text-primary dark:text-white': editor.isActive('code') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleCode().run()"
        >
          <Fa :icon="['fas', 'code']" />
        </button>
        <Dropdown align="center">
          <template #trigger>
            <button
              :class="{ '!text-primary dark:text-white': editor.isActive('code') }"
              class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-"
            >
              <Fa :icon="['fas', 'a']" />

              <div class="h-1 border" :style="{ background: editor.getAttributes('textStyle').color }"></div>
            </button>
          </template>

          <template #content>
            <div class="grid grid-cols-7 gap-2 p-3 max-w-xs">
              <button
                v-for="(color, index) in colors"
                :key="index"
                :style="{ backgroundColor: color }"
                class="w-5 h-5 rounded cursor-pointer border relative"
                @click="editor.chain().focus().setColor(color).run()"
              >
                <div class="absolute-center">
                  {{ editor.getAttributes('textStyle').color === color ? '✓' : '' }}
                </div>
              </button>
            </div>
          </template>
        </Dropdown>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('link') }"
          class="text-white hover:text-gray-400 dark:text-black-400 dark:hover:text-"
          @click.prevent="toggleLink"
        >
          <Fa :icon="['fal', 'link']" />
        </button>
      </div>
    </bubble-menu>
    <EditorContent
      ref="editorContent"
      :editor="editor"
      class="text-[14px] grow"
      style="word-break: break-word"
    />

    <div v-if="disabled" class="absolute w-full h-full z-30">
      <!-- focuses here when editor is disabled -->
      <button ref="disableButton"></button>
    </div>
    <div id="uploading" class="hidden">
      <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        <div class="bg-blue-600 h-2.5 rounded-full progress-bar__inner" style="width: 100%"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { onBeforeUnmount, watch, onMounted, ref } from 'vue'
import { BubbleMenu, Editor, EditorContent } from '@tiptap/vue-3'
import Image from '@tiptap/extension-image'
import TextStyle from '@tiptap/extension-text-style'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import { Link } from '@tiptap/extension-link'
import { initFlowbite } from 'flowbite'
import { Color } from '@tiptap/extension-color'

// libs
import CustomKeyDownHandler from '@/lib/Tiptap/extensions/CustomKeyDownHandler'
import handleDrop from '@/lib/Tiptap/HandleDrop'
import handlePaste from '@/lib/Tiptap/HandlePaste'
import ImageResize from 'tiptap-extension-resize-image'
import PlaceholderPlugin from '@/lib/Tiptap/plugins/PlaceholderPlugin'
import handleUpload from '@/lib/Tiptap/HandleUpload'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const emits = defineEmits(['update:modelValue', 'focus', 'blur'])
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Start typing or adding content...'
  },
  disabled: {
    type: Boolean
  }
})

// states
const isFocused = ref(false)
const editor = ref<Editor>()
const disableButton = ref<HTMLButtonElement>()

// computed
const colors = [
  // Row 1
  '#1f2937',
  '#0055cc',
  '#206a83',
  '#216e4e',
  '#e56910',
  '#ae2e24',
  // Row 2
  '#5e4db2',
  '#758195',
  '#1d7afc',
  '#2898bd',
  '#22a06b',
  '#fea362',
  // Row 3
  '#c9372c',
  '#8270db',
  '#ffffff',
  '#cce0ff',
  '#c6edfb',
  '#baf3db',

  '#f8e6a0',
  '#ffd5d2',
  '#dfd8fd',
]

watch(
  () => props.modelValue,
  () => {
    if (props.modelValue !== editor.value?.getHTML()) {
      editor.value?.commands.setContent(props.modelValue)
    }
  }
)

// functions
const toggleLink = () => {
  if (editor.value?.isActive('link')) {
    return editor.value?.chain().focus().unsetLink().run()
  } else {
    const url = prompt('Enter the URL:')
    if (url) {
      editor.value?.chain().focus().toggleLink({ href: url }).run()
    }
  }
}
function focus() {
  editor.value?.commands.focus()
}

// initialize components based on data attribute selectors
onMounted(() => {
  initFlowbite()

  const placeholderPlugin = PlaceholderPlugin()

  editor.value = new Editor({
    content: props.modelValue,
    extensions: [
      Color,
      CustomKeyDownHandler,
      StarterKit,
      Underline,
      ImageResize,
      Image.configure({ inline: true, allowBase64: true }),
      TextStyle,
      TextAlign.configure({
        types: ['heading', 'paragraph']
      }),
      Placeholder.configure({
        placeholder: props.placeholder,
        emptyEditorClass: 'is-editor-empty'
      }),
      Link.configure({
        HTMLAttributes: {
          target: '_blank', // open link in a new tab
          rel: 'noopener noreferrer' // recommended for security
        },
        openOnClick: false
      })
    ],
    onUpdate: ({ editor }) => {
      const content = editor.getHTML()
      // Emit the custom event with the updated content
      emits('update:modelValue', content)
    },
    onFocus: () => {
      isFocused.value = true
      emits('focus')
    },
    onBlur: () => {
      isFocused.value = false
      emits('blur')
    },
    editorProps: {
      handleDrop: handleDrop,
      handlePaste: (view: any, event: any, slice: any) =>
        handlePaste(view, event, slice, placeholderPlugin)
    }
  })

  editor.value.registerPlugin(placeholderPlugin)
})

onBeforeUnmount(() => {
  editor.value?.destroy()
})

watch(
  () => disableButton.value,
  () => {
    if (disableButton.value) {
      disableButton.value.focus()
    }
  }
)

function onImageUpload(imageInput: any) {
  handleUpload(editor.value?.view, imageInput)
}

defineExpose({
  focus,
  onImageUpload
})
</script>