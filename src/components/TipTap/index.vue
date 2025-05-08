<template>
  <div :class="[border]" class="bg-white rounded dark:bg-black-700 dark:border-gray-600">
    <div v-if="!hideToolbar" class="flex items-center border-b py-2 px-5 dark:border-b-gray-600">
      <button
        type="button"
        data-dropdown-toggle="tiptapDropdown"
        data-dropdown-offset-distance="8"
        data-dropdown-offset-skidding="-5"
        class="flex items-center justify-between text-base px-3 py-1.5 rounded w-[94px] text-gray-700 transition-colors dark:text-black-400 dark:hover:text-white"
      >
        <p class="my-0 font-medium dark:text-white">{{ selectedHeading }}</p>
        <Fa :icon="['fal', 'chevron-down']" class="ml-2" />
      </button>
      <!-- Dropdown menu -->
      <div id="tiptapDropdown" class="z-10 hidden bg-white rounded-lg shadow-md">
        <div class="flex flex-col">
          <button
            :class="{
              'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
                level: 5
              })
            }"
            class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 5 }).run()"
          >
            Normal
          </button>
          <button
            :class="{
              'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
                level: 1
              })
            }"
            class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 1 }).run()"
          >
            <Fa :icon="['fal', 'h1']" />
          </button>
          <button
            :class="{
              'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
                level: 2
              })
            }"
            class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 2 }).run()"
          >
            <Fa :icon="['fal', 'h2']" />
          </button>
          <button
            :class="{
              'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
                level: 3
              })
            }"
            class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 3 }).run()"
          >
            <Fa :icon="['fal', 'h3']" />
          </button>
          <button
            :class="{
              'bg-gray-100 text-primary dark:text-white dark:!bg-black-700': editor.isActive('heading', {
                level: 4
              })
            }"
            class="text-left px-3 py-2 text-gray-800 text-base bg-transparent hover:text-primary hover:bg-gray-100 dark:text-black-400 dark:bg-black-600 dark:hover:!bg-black-700"
            @click.prevent="editor.chain().focus().toggleHeading({ level: 4 }).run()"
          >
            <Fa :icon="['fal', 'h4']" />
          </button>
        </div>
      </div>

      <div class="flex gap-x-5 border-l border-gray-400 pl-5 ml-2 dark:border-l-gray-600">
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('bold') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleBold().run()"
        >
          <Fa :icon="['fas', 'b']" />
        </button>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('italic') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleItalic().run()"
        >
          <Fa :icon="['fas', 'italic']" />
        </button>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('underline') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleUnderline().run()"
        >
          <Fa :icon="['fas', 'underline']" />
        </button>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('strike') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleStrike().run()"
        >
          <Fa :icon="['fas', 'strikethrough']" />
        </button>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('code') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().toggleCode().run()"
        >
          <Fa :icon="['fas', 'code']" />
        </button>
        <button
          :class="{ '!text-primary dark:!text-white': editor.isActive('link') }"
          class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
          @click.prevent="toggleLink"
        >
          <Fa :icon="['fal', 'link']" />
        </button>
      </div>
      <div class="flex items-center">
        <div class="flex items-center gap-x-5 ml-5 pl-5 border-l border-gray-400">
          <button
            :class="{ '!text-primary dark:!text-white': editor.isActive('bulletList') }"
            class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click.prevent="editor.chain().focus().toggleBulletList().run()"
          >
            <Fa :icon="['fas', 'list-ul']" />
          </button>
          <button
            :class="{ '!text-primary dark:!text-white': editor.isActive('orderedList') }"
            class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click.prevent="editor.chain().focus().toggleOrderedList().run()"
          >
            <Fa :icon="['fas', 'list-ol']" />
          </button>
        </div>
        <div class="flex items-center gap-x-5 border-l border-gray-400 pl-5 ml-5">
          <button
            :class="{ '!text-primary dark:!text-white': editor.isActive({ textAlign: 'left' }) }"
            class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click.prevent="editor.chain().focus().setTextAlign('left').run()"
          >
            <Fa :icon="['fas', 'align-left']" />
          </button>
          <button
            :class="{ '!text-primary dark:!text-white': editor.isActive({ textAlign: 'center' }) }"
            class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click.prevent="editor.chain().focus().setTextAlign('center').run()"
          >
            <Fa :icon="['fas', 'align-center']" />
          </button>
          <button
            :class="{ '!text-primary dark:!text-white': editor.isActive({ textAlign: 'right' }) }"
            class="text-gray-600 hover:text-gray-800 dark:text-black-400 dark:hover:text-white"
            @click.prevent="editor.chain().focus().setTextAlign('right').run()"
          >
            <Fa :icon="['fas', 'align-right']" />
          </button>
        </div>
      </div>
      <div class="flex items-center gap-x-5 ml-auto">
        <button
          :disabled="!editor.can().chain().focus().undo().run()"
          class="text-gray-700 cursor-pointer hover:text-primary dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().undo().run()"
        >
          <Fa :icon="['fal', 'rotate-right']" />
        </button>
        <button
          :disabled="!editor.can().chain().focus().redo().run()"
          class="text-gray-700 cursor-pointer hover:text-primary dark:text-black-400 dark:hover:text-white"
          @click.prevent="editor.chain().focus().redo().run()"
        >
          <Fa :icon="['fal', 'rotate-left']" />
        </button>
      </div>
    </div>
    <EditorContent
      ref="editorContent"
      :editor="editor"
      :class="[height, contentPadding]"
      class="text-[14px] overflow-auto dark:text-white"
      style="word-break: break-word"
    />
    <div v-if="!hideFooter" class="flex items-center border-t px-3 py-2 dark:border-t-gray-600">
      <button
        class="border-0 text-base px-3 py-1 rounded text-danger hover:bg-danger/[.15]"
        @click.prevent="editor.commands.clearContent(true)"
      >
        Clear
      </button>

      <div v-if="status" class="ml-auto text-right text-sm text-gray-400 dark:text-black-400">
        {{ status }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, computed, watch, onMounted, toRef } from 'vue'
import { Editor, EditorContent } from '@tiptap/vue-3'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import { Link } from '@tiptap/extension-link'
import { initFlowbite } from 'flowbite'

const emits = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: null
  },
  height: {
    type: String,
    default: 'h-[50vh]'
  },
  hideToolbar: {
    type: Boolean,
    default: false
  },
  hideFooter: {
    type: Boolean,
    default: false
  },
  border: {
    type: String,
    default: 'border'
  },
  contentPadding: {
    type: String,
    default: 'p-4'
  },
  placeholder: {
    type: String,
    default: 'Start typing or adding content...'
  }
})

const localValue = computed(() => props.value)
const placeholder = toRef(props, 'placeholder')

// computed
const selectedHeading = computed(() => {
  if (editor.isActive('heading', { level: 1 })) {
    return 'H1'
  } else if (editor.isActive('heading', { level: 2 })) {
    return 'H2'
  } else if (editor.isActive('heading', { level: 3 })) {
    return 'H3'
  } else if (editor.isActive('heading', { level: 4 })) {
    return 'H4'
  } else {
    return 'Normal'
  }
})
const editor = new Editor({
  content: props.modelValue,
  extensions: [
    StarterKit,
    Underline,
    TextAlign.configure({
      types: ['heading', 'paragraph']
    }),
    Placeholder.configure({
      placeholder: placeholder.value,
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
  }
})

watch(localValue, (value) => {
  const sanitizedValue = value.replace(/(<([^>]+)>)/gi, '')

  if (sanitizedValue.length === 0) {
    return
  }

  const isSame = editor.getHTML() === value

  if (isSame) {
    return
  }

  editor.commands.setContent(value, false)
})

// initialize components based on data attribute selectors
onMounted(() => {
  initFlowbite()
})

onBeforeUnmount(() => {
  editor.destroy()
})

const toggleLink = () => {
  if (editor.isActive('link')) {
    return editor.chain().focus().unsetLink().run()
  } else {
    const url = prompt('Enter the URL:')
    if (url) {
      editor.chain().focus().toggleLink({ href: url }).run()
    }
  }
}
</script>

<style lang="scss">
.ProseMirror {
  p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: var(--gray-300);
    pointer-events: none;
    height: 0;
  }

  p {
    margin-bottom: 1rem;
  }

  li {
    margin: 0;
  }

  li > p {
    margin: 0;
  }

  ul,
  ol {
    list-style: revert;
    padding-left: 1rem;
  }

  a {
    color: #4D11F6 !important;

    &:hover {
      text-decoration: underline !important;
    }
  }
}

.ProseMirror:focus {
  outline: none;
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
</style>
