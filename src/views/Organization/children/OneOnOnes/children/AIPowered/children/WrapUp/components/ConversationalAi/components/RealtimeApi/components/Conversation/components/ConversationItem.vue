<template>
  <div class="conversation-item" :class="{ hidden: !text, 'text-right': item.role == 'user' }">
    <div
      class="border p-3 rounded-lg inline-block dark:border-gray-600 dark:text-white"
      :class="{ 'bg-primary text-white text-right dark:text-white': item.role == 'user' }"
    >
    <VueMarkdown class="message-content" v-if="text" :source="text" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import VueMarkdown from 'vue-markdown-render'

const props = defineProps({
  item: {
    type: Object as PropType<{
      content: Array<{
        text: string
        type: 'input_text' | 'audio' | 'input_audio'
        transcript: string
      }>
      role: 'user' | 'assistant'
      status: string
    }>,
    required: true
  }
})

// computed
const text = computed(() => {
  if (
    props.item.content &&
    props.item.content.length > 0 &&
    props.item.content[0] &&
    (props.item.content[0].type == 'audio' || props.item.content[0].type == 'input_audio')
  ) {
    return props.item.content[0]?.text || props.item.content[0]?.transcript
  }
  return
})
</script>
<style lang="scss" scoped>
.conversation-item {
  & :deep(ul) {
    // return default ul and li styles
    list-style-type: auto!important;
    padding-left: 20px;

    li {
      margin-bottom: 0.5em;
    }
  }

  & :deep(ol) {
    // return default ul and li styles
    list-style-type: auto!important;
    padding-left: 20px;

    li {
      margin-bottom: 0.5em;
    }
  }

  & :deep(.message-content) {
    * {
      margin: revert;
    }
  }
}
</style>