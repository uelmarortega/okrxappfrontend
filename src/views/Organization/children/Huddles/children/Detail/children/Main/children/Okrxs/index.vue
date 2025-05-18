<template>
  <div class="flex h-full">
    <div class="grow flex flex-col h-full max-w-[1065px] mx-auto">
      <div class="pt-4 border-b border-gray-300 flex relative px-4 dark:border-b-gray-600">
        <div class="pb-2 flex items-center">
          <div class="text-xl dark:text-white">OKRx and Scoreboards</div>
          <div class="ml-3">
            <Button size="sm" variant="primary" @click="create"> + Add New </Button>
          </div>
        </div>

        <div class="ml-auto mb-2">
          <BrainstormTimer :timerable-id="huddle.huddle_id" :timerable-type="Model.Huddle" />
        </div>
        <TimerProgressLine :timerable-id="huddle.huddle_id" :timerable-type="Model.Huddle" />
      </div>
      <div class="border-b border-gray-300 flex items-center px-4 dark:border-b-gray-600">
        <OkrxableSelector :filter="filter" @option-selected="create" />
        <div class="ml-3 items-center bg-gray-300 border-2 border-gray-300 rounded dark:border-gray-600">
          <button @click="view = 'active'" :class="{ 'bg-white text-primary dark:text-white dark:bg-black-900': view === 'active' }"
            class="px-2 py-1 h-full text-sm rounded-l whitespace-nowrap transition-colors dark:bg-black-600 dark:text-white">
            <Fa :icon="['fal', 'chart-line']" />
            Active
          </button>
          <button @click="view = 'retired'" :class="{ 'bg-white text-primary dark:text-white dark:bg-black-900': view === 'retired' }"
            class="px-2 py-1 h-full text-sm text-gray-700 rounded-r whitespace-nowrap transition-colors dark:bg-black-600 dark:text-white">
            <Fa :icon="['fad', 'box-archive']" />
            Retired
          </button>
        </div>
        <div class="ml-auto flex">
          <TimeLeft class="mr-2" :timerable-id="huddle.huddle_id" :timerable-type="Model.Huddle" />
          <Redo :timerable-id="huddle.huddle_id" :timerable-type="Model.Huddle" />
        </div>
      </div>
      <div class="scrollbar grow relative" :class="[height > 200 ? 'overflow-y-auto' : 'overflow-hidden']">
        <div class="px-2">
          <TopLevelOkrs :huddle="huddle" ref="top_level_okrs" />
        </div>
        <CustomScrollbar ref="customScrollbar" v-show="view == 'active'"
          class="!absolute w-full h-full pr-[5px] border-gray-300 dark:border-gray-600">
          <div class="pb-[500px] p-3">
            <Brainstorm v-if="huddle.huddle_id" v-show="filter.okrxable_type === 'team'" ref="huddleBrainstorm"
              :okrxable-id="huddle.huddle_id" okrxable-type="huddle" :mode="brainstormMode" displayable
              @handle-open-chats="showChats" />
            <Brainstorm v-if="sessionStore().meta?.current_user_id" v-show="filter.okrxable_type === 'user'"
              ref="userBrainstorm" :okrxable-id="sessionStore().meta?.current_user_id" okrxable-type="user"
              :mode="brainstormMode" displayable @handle-open-chats="showChats" />
          </div>
        </CustomScrollbar>
        <RetiredOkrxs v-if="view == 'retired'"
          :okrxable-id="filter.okrxable_type === 'team' ? huddle.huddle_id : sessionStore().meta?.current_user_id"
          :okrxable-type="filter.okrxable_type === 'team' ? 'huddle' : 'user'" />
      </div>
    </div>
    <div class="ml-auto bg-white border-l w-[350px] xxl:w-[400px] sidebar-content dark:border-l-gray-600 dark:bg-black-700">
      <ChatGptGenerationPanel class="h-full" :okrxableType="filter.okrxable_type === 'team' ? 'huddle' : 'user'"
        :huddle="huddle" v-if="currentSidebarContent === 'chatgpt'" />
      <OkrxTemplate v-else-if="currentSidebarContent === 'template'" class="z-50"
        :okrxableId="filter.okrxable_type === 'user' ? sessionStore().meta?.current_user_id : huddle.huddle_id"
        :okrxableType="filter.okrxable_type === 'team' ? 'huddle' : 'user'" />
      <OkrxComment ref="okrxComments" v-else-if="currentSidebarContent === 'comment'" class="z-50"
        :okrxableId="filter.okrxable_type === 'user' ? sessionStore().meta?.current_user_id : huddle.huddle_id"
        :okrxableType="filter.okrxable_type === 'team' ? 'huddle' : 'user'" :mode="brainstormMode"
        :selectedOkrxId="selectedOkrxId" />
      <OkrxParkingLot v-else-if="currentSidebarContent === 'parking_lot'" class="z-50"
        :okrxableId="filter.okrxable_type === 'user' ? sessionStore().meta?.current_user_id : huddle.huddle_id"
        :okrxableType="filter.okrxable_type === 'team' ? 'huddle' : 'user'" :mode="brainstormMode" />
      <OkrxDisplays v-else class="h-full" :huddle="huddle" :okrxable-type="filter.okrxable_type" />

    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, computed, provide, toRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useElementSize } from '@vueuse/core'

// types
import type { Huddle } from '@/types/Huddle/Huddle'

// enums
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'
import Model from '@/enum/modules/Model'

// stores
import { sessionStore } from '@/stores/session/session'

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import CustomScrollbar from '@/components/atomic-design/atoms/CustomScrollbar.vue'
import ChatGptGenerationPanel from '@/components/atomic-design/organisms/Okrx/ChatGptGenerationPanel/index.vue'

// relative components
import RetiredOkrxs from './components/RetiredOkrxs.vue'
import OkrxableSelector from './components/OkrxableSelector.vue'
import OkrxDisplays from './components/OkrxDisplays/index.vue'
import BrainstormTimer from './components/BrainstormTimer/index.vue'
import TimeLeft from './components/BrainstormTimer/components/TimeLeft.vue'
import Redo from './components/BrainstormTimer/components/Redo.vue'
import TopLevelOkrs from './components/TopLevelOkrs/index.vue'
import TimerProgressLine from './components/BrainstormTimer/components/TimerProgressLine.vue'
import OkrxTemplate from '@/components/atomic-design/molecules/Okrx/OkrxTemplate/index.vue'
import OkrxComment from '@/components/atomic-design/molecules/Okrx/OkrxComments/index.vue'
import OkrxParkingLot from '@/components/atomic-design/molecules/Okrx/OkrxParkingLot/index.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

provide('displayable', { okrxDisplayableType: 'huddle', okrxDisplayableId: toRef(props, 'huddle').value.huddle_id })

const route = useRoute()
const selectedOkrxId = ref<number | string>('')

// state
const huddleBrainstorm = ref<InstanceType<typeof Brainstorm>>()
const userBrainstorm = ref<InstanceType<typeof Brainstorm>>()
const filter = ref<{ okrxable_type: OkrxDisplayType }>({
  okrxable_type: OkrxDisplayType.Team
})
const view = ref<'active' | 'retired'>('active')
const okrxComments = ref<InstanceType<typeof OkrxComment>>()
const top_level_okrs = ref(null)
const { height } = useElementSize(top_level_okrs)
const customScrollbar = ref<InstanceType<typeof CustomScrollbar>>()

// computed
const currentSidebarContent = computed(() => {
  return route.query.sub
})
const brainstormMode = computed(() => {
  if (!route.query.sub) {
    if (filter.value.okrxable_type === 'team') {
      return 'okrx-display-team'
    } else {
      return 'okrx-display-user'
    }
  } else {
    if (route.query.sub === 'parking_lot') {
      return 'parked-okrx'
    }
  }
  return 'okrx'
})

// function
function create() {
  if (filter.value.okrxable_type === 'team') {
    huddleBrainstorm.value?.focusCreate()
  } else {
    userBrainstorm.value?.focusCreate()
  }
}

function showChats(okrxId: number) {
  selectedOkrxId.value = okrxId
  if (okrxComments.value) {
    okrxComments.value.handleOpenChats(okrxId)
  }

}

watch(() => [filter.value.okrxable_type, sessionStore().meta?.current_user_id], () => {
  if (customScrollbar.value) {
    customScrollbar.value.scrollToTopMost()
  }
})
</script>

<style lang="scss" scoped>
.scrollbar::-webkit-scrollbar {
  width: 8px;
}

.scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.scrollbar::-webkit-scrollbar-thumb {
  background: #aaa;
  border-radius: 6px;
  opacity: 0.6;
}
</style>
