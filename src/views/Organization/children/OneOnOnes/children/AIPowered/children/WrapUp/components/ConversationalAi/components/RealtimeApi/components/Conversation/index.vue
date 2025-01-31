<template>
  <PerfectScrollbar ref="scrollable" class="!absolute h-full w-full p-4">
    <div :key="timestamp">
      <ConversationItem class="mb-3" v-for="item in items" :key="item.id" :item="item" />
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, watch, type PropType } from 'vue';

// types
import type RealTimeApi from '@/lib/RealtimeApi/RealtimeApi';

// relative components
import ConversationItem from './components/ConversationItem.vue'

const props = defineProps({
  realtimeApi: {
    type: Object as PropType<RealTimeApi>,
    required: true
  },
})

const timestamp = ref(Date.now())
const scrollable = ref()

// computed
const items = computed(() => props.realtimeApi.items)

watch(() => props.realtimeApi.items, () => {
  timestamp.value = Date.now()

  nextTick(() => {
    if (scrollable.value?.ps.element) {
      scrollable.value.ps.element.scrollTop = scrollable.value.ps.element.scrollHeight
    }
  })
})
</script>