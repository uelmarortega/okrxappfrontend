<template>
  <PerfectScrollbar @ps-scroll-y="handleScroll" ref="scrollable" class="!absolute h-[90%] w-full">
    <div>
      <div v-if="isLoading">
        <LoaderPlaceholder />
      </div>
      <DailyChat :group="group" v-for="group in dailyChatGroups" :key="group.date" @imgLoaded="handleImageLoaded" @messageUpdated="handleMessageUpdated" :firstChatId="firstChatId"/>
      <div v-if="dailyChatGroups.length === 0" class="absolute-center text-gray-400 dark:text-black-400">No messages yet.</div>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { isSameDay, parseISO, startOfDay } from 'date-fns'

// stores
import { chatStore } from '@/stores/chat/chat'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import DailyChat from './components/DailyChat/index.vue'

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  },
  unreadChatsCount: {
    type: Number,
    default: 0
  },
})

const emits = defineEmits(['noMessages'])

// state
const meta = ref()
const isKeepBottom = ref(true)
const scrollable = ref()

// computed
const chats = computed(() =>
  chatStore()
    .entries.filter(
      (i) => i.chatable_id === props.chatableId && i.chatable_type === props.chatableType
    )
    .sort((a, b) => a.chat_id - b.chat_id)
)
const dailyChatGroups = computed(() => {
  let groups: any[] = []

  chats.value.map((chat) => {
    var group_index = 0
    var group = groups.find((i: any, index) => {
      var match = isSameDay(i.date, parseISO(chat.created_at))
      if (match) {
        group_index = index
        return true
      }
      return false
    })

    var is_new_group = false

    if (group) {
      group.chats.push(chat)
    } else {
      is_new_group = true
      group = {
        date: startOfDay(parseISO(chat.created_at)),
        chats: [chat]
      }
    }

    if (is_new_group) {
      groups.push(group)
    } else {
      groups[group_index] = group
    }
  })

  return groups
})
const currentEarliestChat = computed(() => {
  if (chats.value.length === 0) return
  return chats.value[0]
})
const isMoreFetchable = computed(() => {
  if (!meta.value) return true
  return meta.value.current_page < meta.value.last_page
})

const firstChatId = computed(() =>{
  return chats.value[0]?.chat_id
})
const scrollableElement = computed<HTMLElement>(() => scrollable.value?.ps.element)
const isLoading = ref(false)
const originalScrollHeight = ref(0)

// methods
async function fetch() {
  if (!isLoading.value) {
    isLoading.value = true
    const params: any = {
      chatable_id: props.chatableId,
      chatable_type: props.chatableType,
      eager_loads: [
        'user.profile',
        'replyChat.user.profile',
        'emojiReactions.user.profile',
      ]
    }
    if (currentEarliestChat.value) {
      params.earlier_than = currentEarliestChat.value.chat_id
    }

    await chatStore()
      .get({
        params
      })
      .then((data: any) => {
        meta.value = data.meta

        if (isKeepBottom.value) {
          setTimeout(() => {
            toBottomMost()
          }, 100)
        }

        if (data.data.length === 0 && !params.earlier_than) {
          emits('noMessages')
        }
      })
      .finally(() => isLoading.value = false)
  }
}
function toBottomMost() {
  scrollableElement.value.scrollTop = scrollableElement.value.scrollHeight - scrollableElement.value.offsetHeight
  console.log('scrollableElement', {
    scrollTop: scrollableElement.value.scrollTop,
    scrollHeight: scrollableElement.value.scrollHeight,
    offsetHeight: scrollableElement.value.offsetHeight
  })
}
function handleImageLoaded() {
  if (isKeepBottom.value) {
    nextTick(() => {
      toBottomMost()
    })
  }
}
function handleScroll(evt: Event) {
  // detect if scroll is at bottom most
  const target = evt.target as HTMLElement
  if (target.scrollTop === 0) {
    if (isMoreFetchable.value) {
      fetch().then(() => {
        nextTick(() => {
          scrollableElement.value.scrollTop =
            scrollableElement.value.scrollHeight - originalScrollHeight.value
        })
      })
      nextTick(() => {
        originalScrollHeight.value = scrollableElement.value.scrollHeight
      })
    }
  } else {
    isKeepBottom.value = target.scrollTop + target.offsetHeight >= target.scrollHeight
  }
}
function handleMessageUpdated() {
  if (isKeepBottom.value) {
    nextTick(() => {
      toBottomMost()
    })
  }
}

onMounted(() => {
  fetch()
  console.log('scrollableElement', scrollableElement.value)

  if (props.unreadChatsCount > 0) {
    chatStore().markChatsAsRead(props.chatableId, props.chatableType)
  } 
})

watch(
  () => chatStore().newChat,
  (value) => {
    nextTick(() => {
      if (value) {
        toBottomMost()
      }
    })
  }
)

defineExpose({
  isKeepBottom,
  toBottomMost
})
</script>
