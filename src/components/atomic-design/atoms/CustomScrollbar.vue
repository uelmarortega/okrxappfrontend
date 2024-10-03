<template>
  <PerfectScrollbar
    ref="perfectScrollbar"
    :class="computedClass"
    @ps-y-reach-start="putScrollTop = false"
    @ps-y-reach-end="putScrollBottom = false"
    @ps-scroll-up="putScrollBottom = true"
    @ps-scroll-down="putScrollTop = true"
    class="!absolute h-full w-full"
  >
    <slot />
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

const props = defineProps({
  autoBorderTop: {
    type: Boolean
  },
  autoBorderBottom: {
    type: Boolean
  }
})

// states
const putScrollTop = ref(false)
const putScrollBottom = ref(false)
const perfectScrollbar = ref()

// computed
const computedClass = computed(() => {
  var _scroll = ''

  if (putScrollTop.value && props.autoBorderTop) {
    _scroll += ' border-t'
  }

  if (putScrollBottom.value && props.autoBorderBottom) {
    _scroll += ' border-b'
  }

  return _scroll
})

// methods
function scrollToTopMost() {
  if (perfectScrollbar.value) {
    perfectScrollbar.value.ps.element.scrollTop = 0
  }
}
function scrollToBottomMost() {
  if (perfectScrollbar.value) {
    perfectScrollbar.value.ps.element.scrollTop =
      perfectScrollbar.value.ps.element.scrollHeight -
      perfectScrollbar.value.ps.element.offsetHeight
  }
}

defineExpose({
  scrollToBottomMost,
  scrollToTopMost
})
</script>
