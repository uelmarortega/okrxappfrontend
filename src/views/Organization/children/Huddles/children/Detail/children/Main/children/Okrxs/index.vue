<template>
  <div class="flex flex-col h-full">
    <div class="p-4">
      <div class="pb-2 flex max-w-[1000px] mx-auto items-center border-b border-gray-300">
        <div class="text-xl">OKRx and Scoreboards</div>
        <div class="ml-3">
          <Button size="sm" variant="primary" @click="create"> + Add New </Button>
        </div>
        <div class="ml-auto flex items-center bg-white border-2 border-gray-300 rounded">
          <button
            @click="view = 'active'"
            :class="{ 'bg-primary text-white': view === 'active' }"
            class="px-2 py-1 h-full text-sm rounded-l w-full whitespace-nowrap transition-colors"
          >
            <Fa :icon="['fal', 'chart-line']" />
            Active
          </button>
          <button
            @click="view = 'retired'"
            :class="{ 'bg-primary text-white': view === 'retired' }"
            class="px-2 py-1 h-full text-sm text-gray-700 rounded-r w-full whitespace-nowrap transition-colors"
          >
            <Fa :icon="['fad', 'box-archive']" />
            Retired
          </button>
        </div>
      </div>
    </div>

    <div class="grow relative">
      <PerfectScrollbar v-show="view == 'active'" class="!absolute w-full h-full pb-[500px] p-4">
        <div class="max-w-[1000px] mx-auto">
          <Brainstorm
            ref="brainstorm"
            :okrxable-id="okrxableId || 0"
            :okrxable-type="okrxableType"
          />
        </div>
      </PerfectScrollbar>
      <RetiredOkrxs v-if="view == 'retired'" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, type PropType, ref } from 'vue'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

// relative components
import RetiredOkrxs from './components/RetiredOkrxs.vue'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>
  }
})

// state
const brainstorm = ref<typeof Brainstorm>()
const okrxableType = ref<'huddle' | 'user'>('huddle')
const view = ref<'active' | 'retired'>('active')

// computed
const okrxableId = computed(() => {
  if (okrxableType.value == 'huddle') {
    return props.huddle?.huddle_id
  } else {
    return sessionStore().meta?.current_user_id
  }
})

// function
function create() {
  brainstorm.value?.focusCreate()
}
</script>
