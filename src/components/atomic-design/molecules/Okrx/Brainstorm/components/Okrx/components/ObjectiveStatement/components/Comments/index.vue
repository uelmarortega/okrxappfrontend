<template>
  <div>
    <button @click="showComments" class="text-gray-600 hover:text-gray-800 relative">
      <Fa :icon="['fal', 'comment']" />

      <div v-if="okrx.unread_chats_count > 0" class="absolute h-[20px] w-[20px] rounded-full bg-danger top-0 translate-y-[-50%] left-0">
        <div class="absolute-center text-white text-sm">
          {{ unreadChatsCount }}
        </div>
      </div>
    </button>

    <OkrxCommentModal ref="okrxCommentModal" :okrx="okrx"/>
  </div>
</template>
<script setup lang="ts">
// common components
import OkrxCommentModal from '@/components/atomic-design/molecules/Okrx/OkrxCommentModal/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import { computed, ref, type PropType } from 'vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const okrxCommentModal = ref<InstanceType <typeof OkrxCommentModal>>()

// computed
const unreadChatsCount = computed(() => {
  return props.okrx.unread_chats_count > 5 ? '5+' : props.okrx.unread_chats_count
})

// functions
function showComments() {
  if (okrxCommentModal.value) {
    okrxCommentModal.value.show()
  }
}
</script>