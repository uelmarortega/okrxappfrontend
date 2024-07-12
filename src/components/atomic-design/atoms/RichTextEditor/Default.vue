<template>
  <div class="flex flex-col relative">
    <div v-if="editor" class="flex items-center border-b py-2" :class="emptyLabel ? 'justify-center' : 'px-5'">
      <div v-if="label" class="font-semibold mr-auto">{{ label }}</div>
      <div v-if="$slots.prependToolbar">
        <slot name="prependToolbar" />
      </div>
      <Dropdown text="Bottom">
        <template #trigger>
          <button
            class="flex items-center justify-between text-base px-3 py-1.5 rounded w-[94px] text-gray-700 transition-colors hover:bg-gray-100">
            <p class="my-0 font-medium">{{ selectedHeading }}</p>
            <Fa :icon="['fal', 'chevron-down']" class="ml-2" />
          </button>
        </template>
        <list-group>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary': editor.isActive('heading', {
              level: 5
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 1 }).run()">
            Normal
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary': editor.isActive('heading', {
              level: 1
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 1 }).run()">
            <Fa :icon="['fal', 'h1']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary': editor.isActive('heading', {
              level: 2
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 2 }).run()">
            <Fa :icon="['fal', 'h2']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary': editor.isActive('heading', {
              level: 3
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 3 }).run()">
            <Fa :icon="['fal', 'h3']" />
          </ListGroupItem>
          <ListGroupItem :class="{
            'bg-gray-100 text-primary': editor.isActive('heading', {
              level: 4
            })
          }" class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 4 }).run()">
            <Fa :icon="['fal', 'h4']" />
          </ListGroupItem>
        </list-group>
      </Dropdown>

      <div class="flex gap-x-5 border-l border-gray-400 pl-5 ml-2">
        <button :class="{ '!text-primary': editor.isActive('bold') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleBold().run()">
          <Fa :icon="['fas', 'b']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('italic') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleItalic().run()">
          <Fa :icon="['fas', 'italic']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('underline') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleUnderline().run()">
          <Fa :icon="['fas', 'underline']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('bulletList') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleBulletList().run()">
          <Fa :icon="['fas', 'list-ul']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('orderedList') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleOrderedList().run()">
          <Fa :icon="['fas', 'list-ol']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('strike') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleStrike().run()">
          <Fa :icon="['fas', 'strikethrough']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('code') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="editor.chain().focus().toggleCode().run()">
          <Fa :icon="['fas', 'code']" />
        </button>
        <button :class="{ '!text-primary': editor.isActive('link') }" class="text-gray-600 hover:text-gray-800"
          @click.prevent="toggleLink">
          <Fa :icon="['fal', 'link']" />
        </button>
      </div>
      <div v-if="$slots.appendToolbar" :class="emptyLabel ? '' : 'ml-5 flex items-center flex-1'">
        <slot name="appendToolbar" />
        <span v-if="!editor.isEditable">
          <span>
            <Spinner class="inline-block mr-2" />
          </span>
          Editor is busy...
        </span>
      </div>
    </div>
    <div class="grow relative">
      <PerfectScrollbar id="calendar-scrollbar" class="w-full h-full flex flex-col"
        :class="{ '!absolute': autoScroll }">
        <div class="mx-auto flex-1 w-full" :class="{ 'max-w-[900px]': applyMaxWidth }">
          <EditorContent ref="editorContent" :editor="editor" class="text-[14px] h-full"
            style="word-break: break-word" />
        </div>
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Dropdown, ListGroup, ListGroupItem, Spinner } from 'flowbite-vue'
import { onBeforeUnmount, watch, onMounted, ref, computed } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { Editor, EditorContent } from '@tiptap/vue-3'
import ImageResize from 'tiptap-extension-resize-image';
import Image from '@tiptap/extension-image';
import TextStyle from '@tiptap/extension-text-style'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Color } from '@tiptap/extension-color'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import { Link } from '@tiptap/extension-link'
import { initFlowbite } from 'flowbite'
import handleDrop from '@/lib/Tiptap/HandleDrop';
import handlePaste from '@/lib/Tiptap/HandlePaste';
import PlaceholderPlugin from '@/lib/Tiptap/plugins/PlaceholderPlugin'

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
  emptyLabel: Boolean,
})

// states
const isFocused = ref(false)
const editor = ref<Editor>()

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
      StarterKit,
      Underline,
      ImageResize,
      Image.configure({ inline: true, allowBase64: true, }),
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
      handlePaste: (view: any, event: any, slice: any) => handlePaste(view, event, slice, placeholderPlugin),
    },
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
<style lang="scss" scoped>
:deep(.ProseMirror) {
  height: 100%;
  padding: 1rem;
  padding-bottom: 100px;
  min-height: 100px;

  &:focus {
    outline: none;
  }

  p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: var(--gray-300);
    pointer-events: none;
    height: 0;
  }

  li {
    margin: 0;
  }

  li>p {
    margin: 0;
  }

  ul,
  ol {
    list-style: revert;
    padding-left: 1rem;
  }

  a {
    color: #1560f6 !important;

    &:hover {
      text-decoration: underline !important;
    }
  }

  h1 {
    font-size: 1.875rem;
  }

  h2 {
    font-size: 1.5rem;
  }

  h3 {
    font-size: 1.25rem;
  }

  h4 {
    font-size: 1.125rem;
  }

  h5 {
    font-size: 1rem;
  }
}
</style>
