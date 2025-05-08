<template>
  <div class="border-b dark:border-b-gray-600 cursor-pointer pl-1 pt-2" @click="$emit('openChats', okrx.okrx_id)">
    <div class="bg-white rounded border border-gray-300 dark:bg-black-600 dark:border-gray-600">
      <div>
        <ObjectiveStatement ref="objectiveStatement" @showKeyResult="focusOnKeyResult" @showXFactor="showXFactors"
          :okrx="okrx" :inputClass="isKeyResultVisible ? 'border-b dark:border-b-black-600 rounded-b-none' : ''"
          :isKeyResultVisible="isKeyResultVisible" :isXFactorsVisible="false" />
        <KeyResult ref="keyResult" :okrx="okrx" @enter="handleEnter" />
      </div>

    </div>
    <OkrxBrainstormChat :chat="latestChat" class="pt-3 pb-1" />
  </div>
  <div v-if="xFactors.length > 0" class="pl-1 ">
    <div v-for="xFactor in xFactors" :key="xFactor.okrx_id" :okrx="xFactor"
      class="border-b dark:border-b-black-600 pb-3 pt-2 cursor-pointer" @click="$emit('openChats', xFactor.okrx_id)">
      <XFactorVue ref="xFactorsVue" :okrx="xFactor" :okrxableId="xFactor.okrxable_id"
        :okrxableType="xFactor.okrxable_type" :parentId="xFactor.parent_id" :readOnly="readOnly" :mode="mode" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref, type PropType, watch } from 'vue'

// store
import { chatStore } from '@/stores/chat/chat'
import { okrxStore } from '@/stores/okrx/okrx'
// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ObjectiveStatement from './components/ObjectiveStatement/index.vue'
import KeyResult from './components/KeyResult/index.vue'
import XFactorVue from './components/XFactor/index.vue'
import OkrxBrainstormChat from '@/components/atomic-design/molecules/Okrx/OkrxComments/components/OkrxBrainstormChatList/components/OkrxBrainstormChat.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  hideXfactors: {
    type: Boolean
  },
  stateFilter: {
    type: Function,
  },
  isIncludeRetired: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user'>,
    default: 'okrx'
  },
})

// state
const isKeyResultVisible = ref(false)
const isXFactorsVisible = ref(false)
const keyResult = ref<InstanceType<typeof KeyResult>>()
const xFactorsVue: any = ref(null)
const objectiveStatement = ref<InstanceType<typeof ObjectiveStatement>>()

// computed
const latestChat = computed(() => {
  return chatStore().entries.sort((a: any, b: any) => b.chat_id - a.chat_id)
    .find((chat: any) => {
      return chat.chatable_id === props.okrx.okrx_id && chat.chatable_type === 'okrx'
    })
})

const xFactors = computed(() => {
  return okrxStore()
    .entries.filter(
      (entry: any) => {
        let match = entry.type == 'xfactor' && entry.parent_id == props.okrx.okrx_id
        return match
      }

    )
    .sort((a: any, b: any) => a.order - b.order)
})

defineEmits(['openChats'])

// methods
function focusOnKeyResult() {
  isKeyResultVisible.value = true

  nextTick(() => {
    keyResult.value?.focus()
  })
}

function showXFactors() {
  isXFactorsVisible.value = true

  nextTick(() => {
    xFactorsVue.value.create()
  })
}
function handleEnter() {
  showXFactors()
}

function getChats() {
  chatStore().get({
    params: {
      chatable_id: props.okrx.okrx_id,
      chatable_type: 'okrx',
      order: 'id',
      order_direction: 'desc',
      eager_loads: ['user.profile']
    }
  })
}

watch(() => props.okrx, () => {
  getChats()
}, { immediate: true })
</script>
