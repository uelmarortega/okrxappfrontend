<template>
  <div class="border border-gray-300 bg-white rounded dark:bg-black-700 dark:border-gray-600">
    <div class="relative">
      <div class="absolute top-[50%] translate-y-[-50%] left-2">
        <XFactorIcon v-tippy="'XFactor'" />
      </div>
      <XFactorStatement :okrx="okrx" :paddingRight="paddingRight" />

      <div class="options absolute right-[10px] top-2">
        <div class="flex space-x-3">
          <Converter :okrx="okrx" v-if="showConvertButton" />
          <Options ref="options" :okrx="okrx" v-if="okrx.status === Status.Draft" />
        </div>
      </div>
    </div>
    <CardDisplay v-if="okrx.status !== Status.Draft" :okrx="okrx" />
  </div>
  <OkrxBrainstormChat :chat="latestChat" class="pt-3 pb-1" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'

// enums
import Status from '@/enum/modules/okrx/Status'

//store
import { chatStore } from '@/stores/chat/chat'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import CardDisplay from '@/components/atomic-design/molecules/Okrx/CardDisplay/index.vue'
import OkrxBrainstormChat from '@/components/atomic-design/molecules/Okrx/OkrxComments/components/OkrxBrainstormChatList/components/OkrxBrainstormChat.vue'


// relative components
import Options from './components/Options.vue'
import Converter from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'
import XFactorStatement from './components/XFactorStatement.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// state
const options = ref<InstanceType<typeof Options>>()
// computed
const showConvertButton = computed(() => props.okrx.status === 'draft')
const showOptions = computed(() => true)
const paddingRight = computed(() => {
  let padding = 30

  if (showConvertButton.value) {
    padding += 30
  }
  if (showOptions.value) {
    padding += 30
  }

  return padding
})

const latestChat = computed(() => {
  return chatStore().entries.sort((a: any, b: any) => b.chat_id - a.chat_id)
    .find((chat: any) => {
      return chat.chatable_id === props.okrx.okrx_id && chat.chatable_type === 'okrx'
    })
})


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