<template>
  <div class="h-full relative dark:bg-black-700" style="z-index:20;">
    <div class="h-full overflow-y-hidden " v-if="currentOkrxId">
      <div class="border-b dark:border-b-gray-600 flex h-10 w-full items-center p-3 justify-between  overflow-y-hidden">
        <div>
          <Fa :icon="['fal', 'comment']" class="mr-2 text-gray-700 dark:text-black-400" />
          <span class="text-gray-700 dark:text-white">Comments for:</span>
        </div>
        <div>
          <Fa :icon="['fal', 'times']" class="mr-2 text-gray-700 cursor-pointer dark:text-black-400" @click="currentOkrxId = null" />
        </div>
      </div>
      <OkrxBrainstormChat :okrx="currentOkrx!" />
    </div>
    <div class="h-full " v-else>
      <OkrxBrainstormChatList :okrxable-id="okrxableId" :okrxable-type="okrxableType" @openChats="handleOpenChats" />
    </div>
  </div>
</template>
<script setup lang="ts">
//  npm dependencies
import { type PropType, ref, computed, onMounted } from 'vue'
// related components
import OkrxBrainstormChatList from './components/OkrxBrainstormChatList/index.vue'
import OkrxBrainstormChat from './components/OkrxBrainstormChat/index.vue'

//store
import { okrxStore } from '@/stores/okrx/okrx'
//type
import type { Okrx } from '@/types/Okrx/Okrx'

const props = defineProps({
  okrxableId: {
    type: [String, Number],
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  },
  mode: {
    type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user' | "parked-okrx">,
    default: 'okrx'
  },
  selectedOkrxId: {
    type: [String, Number],
    default: null
  },
})
const currentOkrxId = ref<string | number | null>(null)
const currentOkrx = computed(() => {
  return okrxStore().entries.find((okrx: Okrx) => okrx.okrx_id === currentOkrxId.value)
})

function handleOpenChats(okrxId: string | number) {
  currentOkrxId.value = okrxId
}

onMounted(() => {
  currentOkrxId.value = props.selectedOkrxId
})

defineExpose({
  handleOpenChats
})
</script>