<template>
  <div ref="groupElement" class="relative">
    <div
      class="date-stamp relative flex py-3"
      :class="timestampPositionTop ? 'is-active z-10' : 'text-gray-500 dark:text-black-400'"
      :style="{ transform: `translateY(${timestampPositionTop}px)` }"
    >
      <div
        :class="timestampPositionTop ? 'shadow bg-white rounded-full font-semibold' : ''"
        class="transition-all duration-200 label mx-auto bg-gray-100 relative px-3 text-sm dark:text-black-400 dark:bg-black-800"
      >
        {{ timestamp }}
      </div>
    </div>
    <Chat :chat="chat" v-for="chat in chats" :key="chat.chat_id" @imgLoaded="$evt => $emit('imgLoaded')" @messageUpdated="$evt => $emit('messageUpdated')" :firstChatId="firstChatId" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { isSameDay, isSameYear, isYesterday } from 'date-fns'
import { format } from 'date-fns'

// types
import { type Chat as ChatType } from '@/types/Chat/Chat'

// stores
import { timerStore } from '@/stores/timer'

// relative components
import Chat from './components/Chat/index.vue'

const props = defineProps({
  group: {
    type: Object,
    required: true
  },
  firstChatId: {
    type: Number,
    required: true
  }
})

// states
const groupElement = ref<HTMLElement>()
const positionTop = ref(0)
const height = ref(0)

// computed
const chats = computed<ChatType[]>(() => props.group.chats)
const timestamp = computed(() => {
  var date = props.group.date

  if (isSameDay(date, timerStore().date)) {
    return 'Today'
  } else if (isYesterday(date)) {
    return 'Yesterday'
  } else if (isSameYear(date, timerStore().date)) {
    return format(date, 'eeee, MMMM do')
  } else {
    return format(date, 'eeee, MMMM do, yyyy')
  }
})
const scrollableElement = computed(() => groupElement.value?.closest('.ps'))
const timestampPositionTop = computed(() => {
  if (positionTop.value < 1) {
    var top = positionTop.value * -1

    return top > height.value ? height.value : top
  } else {
    return 0
  }
})

// methods
function handleScroll() {
  positionTop.value =
    (groupElement.value?.offsetTop || 0) - (scrollableElement.value?.scrollTop || 0)
}

let resizeObserver: ResizeObserver
onMounted(() => {
  scrollableElement.value?.addEventListener('scroll', handleScroll)

  resizeObserver = new ResizeObserver(() => {
    height.value = groupElement.value?.offsetHeight || 0
  })

  if (groupElement.value) {
    height.value = groupElement.value.offsetHeight
    resizeObserver.observe(groupElement.value)
  }
})
onBeforeUnmount(() => {
  scrollableElement.value?.removeEventListener('scroll', handleScroll)
})
</script>
<style scoped lang="scss">
.date-stamp {
  &::before {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    content: '';
    width: 100%;
    height: 1px;
    background-color: rgba(0, 0, 0, 0.164);
  }

  .dark &::before {
    background-color: #9ca3af
  }

  &.is-active {
    &::before {
      display: none;
    }
  }
}
</style>
