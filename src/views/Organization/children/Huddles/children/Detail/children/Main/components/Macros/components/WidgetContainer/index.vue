<template>
  <div ref="expandPanel"
    class="transition-all duration-500 absolute h-full w-0 bg-white right-full border-l shadow-lg z-20 dark:border-l-gray-600">
    <div v-if="displayedInitially" class="content w-[400px] h-full absolute">
      <ChatWidget v-if="activeWidget === 'chat'" ref="chatWidget" @close="handleClose" class="grow"
        :chatableId="macroableId" :chatableType="macroableType" />
      <NoteWidget v-if="activeWidget === 'note'" ref="noteWidget" @close="handleClose" class="grow"
        :noteableId="macroableId" :noteableType="macroableType" :huddleId="macroableId" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { nextTick, ref } from 'vue'

// relative components
import ChatWidget from './components/ChatWidget/index.vue'
import NoteWidget from './components/NoteWidget/index.vue'

defineProps({
  macroableId: {
    type: Number,
    required: true
  },
  macroableType: {
    type: String,
    required: true
  }
})

const emits = defineEmits(['close'])

// states
const isExpanded = ref(false)
const expandPanel = ref<HTMLElement>()
const displayedInitially = ref(false)

const chatWidget = ref<InstanceType<typeof ChatWidget>>()
const noteWidget = ref<InstanceType<typeof NoteWidget>>()
const activeWidget = ref('') // Default to 'chat'

// methods
let timeout: any
function expand(yes: boolean) {
  if (!displayedInitially.value) {
    displayedInitially.value = true
  }

  if (expandPanel.value) {
    isExpanded.value = yes
    var content = expandPanel.value.querySelector('.content') as HTMLElement

    nextTick(() => {
      if (activeWidget.value === 'chat') {
        chatWidget.value?.focus()
        chatWidget.value?.messageFeedToBottomMost()
      } else if (activeWidget.value === 'note') {
        // noteWidget.value?.focus() // Focus NoteWidget if active
      }
    })

    expandPanel.value.style.overflow = 'hidden'
    if (content && yes) {
      content.style.display = 'block'
    }

    if (yes) {
      expandPanel.value.style.width = '400px'
    } else {
      expandPanel.value.style.width = '0px'
    }

    clearTimeout(timeout)

    timeout = setTimeout(() => {
      if (expandPanel.value) {
        expandPanel.value.style.overflow = 'visible'
        if (content && !yes) {
          content.style.display = 'none'
        }
      }
    }, 500)
  }
}

function widgetSelection(selected: string) {
  activeWidget.value = selected
}

function handleClose() {
  expand(false)
  emits('close')
}

defineExpose({
  expand,
  widgetSelection,
  activeWidget
})
</script>
