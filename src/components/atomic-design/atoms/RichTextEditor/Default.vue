<template>
  <div class="flex flex-col relative">
    <div v-if="editor" class="flex items-center border-b py-2 dark:border-b-gray-600" :class="emptyLabel ? 'justify-center' : 'px-5'">
      <div v-if="label" class="font-semibold mr-auto whitespace-nowrap dark:text-white">{{ label }}</div>
      <div v-if="$slots.prependToolbar">
        <slot name="prependToolbar" />
      </div>
      <Dropdown align="left">
        <template #trigger>
          <button
            type="button"
            class="flex items-center justify-between text-base px-3 py-1.5 rounded w-[94px] text-gray-700 transition-colors hover:bg-gray-100 dark:text-black-400 dark:hover:text-white dark:bg-black-600">
            <p class="my-0 font-medium dark:text-white">{{ selectedHeading }}</p>
            <Fa :icon="['fal', 'chevron-down']" class="ml-2" />
          </button>
        </template>
        <template #content>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
              level: 5
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 5 }).run()">
            Normal
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
              level: 1
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 1 }).run()">
            <Fa :icon="['fal', 'h1']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary dark:text-white dark:bg-black-700': editor.isActive('heading', {
              level: 2
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 2 }).run()">
            <Fa :icon="['fal', 'h2']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary dark:text-white dark:bg-black-700': editor.isActive('heading', {
              level: 3
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 3 }).run()">
            <Fa :icon="['fal', 'h3']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary dark:text-white dark:bg-black-700': editor.isActive('heading', {
              level: 4
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 4 }).run()">
            <Fa :icon="['fal', 'h4']" />
          </ListGroupItem>
        </template>
      </Dropdown>

      <div class="flex gap-x-5 border-l border-gray-400 pl-5 ml-2 dark:border-gray-600">
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('bold') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleBold().run()">
          <Fa :icon="['fas', 'b']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('italic') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleItalic().run()">
          <Fa :icon="['fas', 'italic']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('underline') }" v-if="!disableToolbarUnderline"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white" @click.prevent="editor.chain().focus().toggleUnderline().run()">
          <Fa :icon="['fas', 'underline']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('bulletList') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleBulletList().run()">
          <Fa :icon="['fas', 'list-ul']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('orderedList') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleOrderedList().run()">
          <Fa :icon="['fas', 'list-ol']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('strike') }" v-if="!disableToolbarStrike"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white" @click.prevent="editor.chain().focus().toggleStrike().run()">
          <Fa :icon="['fas', 'strikethrough']" />
        </button>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('code') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleCode().run()" v-if="!disableToolbarCode">
          <Fa :icon="['fas', 'code']" />
        </button>
        <Dropdown align="right">
          <template #trigger>
            <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('code') }" class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white">
              <Fa :icon="['fas', 'a']" />

              <div class="h-1.5 w-4 border mt-[-3px] rounded"
                :style="{ background: editor.getAttributes('textStyle').color }"></div>
            </button>
          </template>

          <template #content>
            <div class="grid grid-cols-7 gap-2 p-3 max-w-xs">
              <div v-for="(color, index) in colors" :key="index" :style="{ backgroundColor: color }"
                class="w-5 h-5 rounded cursor-pointer border relative"
                @click="editor.chain().focus().setColor(color).run()">
                <div class="absolute-center">
                  {{ editor.getAttributes('textStyle').color === color ? '✓' : '' }}
                </div>
              </div>
            </div>
          </template>
        </Dropdown>
        <button type="button" :class="{ '!text-primary dark:!text-white': editor.isActive('link') }" v-if="!disableToolbarLink"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white" @click.prevent="toggleLink">
          <Fa :icon="['fal', 'link']" />
        </button>
      </div>
      <div v-if="$slots.appendToolbar" :class="emptyLabel ? '' : 'ml-5 flex items-center'">
        <slot name="appendToolbar" />
        <span v-if="!editor.isEditable">
          <span>
            <Spinner color="purple" class="inline-block mr-2" />
          </span>
          <span v-if="isShowBusyText">Editor is busy...</span>
        </span>
      </div>
    </div>
    <div class="grow relative">
      <PerfectScrollbar id="calendar-scrollbar" class="w-full h-full flex flex-col"
        :class="{ '!absolute': autoScroll }">
        <div class="mx-auto flex-1 w-full" :class="{ 'max-w-[900px]': applyMaxWidth }">
          <EditorContent ref="editorContent" :editor="editor" class="text-[14px] h-full default-editor"
            style="word-break: break-word" />
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem, Spinner } from 'flowbite-vue'
import { onBeforeUnmount, watch, onMounted, ref, computed } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { Editor, EditorContent } from '@tiptap/vue-3'
import ImageResize from 'tiptap-extension-resize-image'
import Image from '@tiptap/extension-image'
import TextStyle from '@tiptap/extension-text-style'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Color } from '@tiptap/extension-color'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import { Link } from '@tiptap/extension-link'
import { initFlowbite } from 'flowbite'

// libs
import handleDrop from '@/lib/Tiptap/HandleDrop'
import handlePaste from '@/lib/Tiptap/HandlePaste'
import PlaceholderPlugin from '@/lib/Tiptap/plugins/PlaceholderPlugin'
import { Indent } from '@/lib/Tiptap/extensions/Indent'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

const emits = defineEmits(['update:modelValue', 'focus', 'blur', 'change'])
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Start typing or adding content...'
  },
  label: {
    type: String
  },
  debounce: {
    type: Number,
    default: 0
  },
  autoScroll: {
    type: Boolean
  },
  applyMaxWidth: {
    type: Boolean
  },
  isShowBusyText: {
    type: Boolean,
    default: true,
  },
  isEditable: {
    type: Boolean,
    default: true,
  },
  emptyLabel: Boolean,
  disableToolbarCode: Boolean,
  disableToolbarStrike: Boolean,
  disableToolbarUnderline: Boolean,
  disableToolbarLink: Boolean,
})

// states
const isFocused = ref(false)
const editor = ref<Editor>()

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
  '#dfd8fd'
]

// computed
const selectedHeading = computed(() => {
  if (editor.value?.isActive('heading', { level: 1 })) {
    return 'H1'
  } else if (editor.value?.isActive('heading', { level: 2 })) {
    return 'H2'
  } else if (editor.value?.isActive('heading', { level: 3 })) {
    return 'H3'
  } else if (editor.value?.isActive('heading', { level: 4 })) {
    return 'H4'
  } else {
    return 'Normal'
  }
})

watch(
  () => props.modelValue,
  () => {
    if (props.modelValue !== editor.value?.getHTML()) {
      editor.value?.commands.setContent(props.modelValue)
    }
  }
)

let debounceTimeout: any

// initialize components based on data attribute selectors
onMounted(() => {
  initFlowbite()

  const placeholderPlugin = PlaceholderPlugin()

  editor.value = new Editor({
    content: props.modelValue,
    extensions: [
      Indent,
      StarterKit,
      Underline,
      ImageResize,
      Image.configure({ inline: true, allowBase64: true }),
      Color,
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
    editable: props.isEditable,
    onUpdate: handleUpdate,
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

  if (debounceTimeout) {
    clearTimeout(debounceTimeout)
    emits('update:modelValue', editor.value?.getHTML())
    emits('change', editor.value?.getHTML())
  }
})

// methods
function focus(start: boolean = false) {
  editor.value?.commands.focus(start ? 'start' : 'end')
}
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
function handleUpdate() {
  const content = editor.value?.getHTML()
  // Emit the custom event with the updated content
  if (debounceTimeout) {
    clearTimeout(debounceTimeout)
  }

  if (props.debounce > 0) {
    debounceTimeout = setTimeout(() => {
      emits('update:modelValue', content)
      emits('change', content)
      debounceTimeout = null
    }, props.debounce)
  } else {
    emits('update:modelValue', content)
    emits('change', content)
  }
}

defineExpose({
  focus
})
</script>