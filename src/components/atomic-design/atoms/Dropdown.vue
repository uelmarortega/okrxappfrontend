<template>
  <div class="relative">
    <div @click="open = !open" class="relative">
      <slot name="trigger" v-bind="{ show, close }" />
    </div>

    <!-- Full Screen Dropdown Overlay -->
    <div v-show="open" class="fixed inset-0 z-[51]" @click="handleOverlayClick"></div>

    <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-show="open" class="absolute !z-[10000] mt-1 rounded-md shadow-lg"
        :class="[widthClass, alignmentClasses, forceWidth]" style="display: none">
        <div class="rounded-md ring-0 ring-opacity-5" :class="contentClasses" @click="handleContentClick">
          <slot name="content" v-bind="{ close }" />
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  align: {
    type: String,
    default: 'right'
  },
  width: {
    type: String,
    default: '48'
  },
  contentClasses: {
    type: String,
    default: 'py-1 bg-white dark:bg-black-600'
  },
  dontCloseOnContentClick: {
    type: Boolean,
    default: false
  },
  fullWidth: Boolean
})

const closeOnEscape = (e) => {
  if (open.value && e.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => document.addEventListener('keydown', closeOnEscape))
onUnmounted(() => document.removeEventListener('keydown', closeOnEscape))

const widthClass = computed(() => {
  return props.width
    ? 'w-' + (props.width.toString().includes('px') ? props.width : props.width)
    : 'w-48'
})

const alignmentClasses = computed(() => {
  if (props.align === 'left') {
    return 'origin-top-left left-0'
  } else if (props.align === 'right') {
    return 'origin-top-right right-0'
  } else if (props.align === 'center') {
    return 'origin-top-right left-[50%] translate-x-[-50%]'
  } else {
    return 'origin-top'
  }
})

const forceWidth = computed(() => {
  if (props.fullWidth) {
    return '!w-full'
  }
  return
})

const open = ref(false)

function show() {
  open.value = true
}

function close() {
  open.value = false
}

function handleOverlayClick() {
  open.value = false
}

function handleContentClick(event) {
  if (props.dontCloseOnContentClick) {
    event.stopPropagation()
  }
}

defineExpose({
  close,
  show
})
</script>
