<template>
  <div>
    <button @click="showComments" class="text-gray-600 hover:text-gray-800 relative dark:text-black-400 dark:hover:text-white">
      <Fa :icon="['fal', 'comment']" />

      <div v-if="okrx.unread_chats_count > 0"
        class="absolute h-[20px] w-[20px] rounded-full bg-danger top-0 translate-y-[-50%] left-0">
        <div class="absolute-center text-white text-sm">
          {{ unreadChatsCount }}
        </div>
      </div>
    </button>

    <OkrxCommentModal ref="okrxCommentModal" :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router';
import { computed, ref, type PropType } from 'vue';

// common components
import OkrxCommentModal from '@/components/atomic-design/molecules/Okrx/OkrxCommentModal/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
//store 
import { okrxDisplayStore } from '@/stores/okrx/okrx_display';
//enum
import Model from '@/enum/modules/Model';
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const route = useRoute()
const router = useRouter()

const okrxCommentModal = ref<InstanceType<typeof OkrxCommentModal>>()

// computed
const unreadChatsCount = computed(() => {
  return props.okrx.unread_chats_count > 5 ? '5+' : props.okrx.unread_chats_count
})

const currentRoute: any = computed(() => {
  return route
})

const emits = defineEmits(['showComments'])

const checkTopLevelOkrx = computed(() => okrxDisplayStore().entries.find(i => i.okrx_id === props.okrx.okrx_id &&
  i.okrx_displayable_type === Model.Huddle &&
  i.type === OkrxDisplayType.TopLevelOkr)
)

// functions
function showComments() {
  if (okrxCommentModal.value && (currentRoute.value.name !== 'huddle.main.okrxs' || checkTopLevelOkrx.value)) {
    okrxCommentModal.value.show()
  } else {
    router.push({ query: { sub: 'comment' } })
    emits('showComments')
  }
}
</script>