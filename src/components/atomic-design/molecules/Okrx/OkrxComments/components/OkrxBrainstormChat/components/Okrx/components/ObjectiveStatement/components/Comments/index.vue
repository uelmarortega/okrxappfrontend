<template>
  <div>
    <button @click="showComments" class="text-gray-600 hover:text-gray-800">
      <Fa :icon="['fal', 'comment']" />
    </button>

    <OkrxCommentModal ref="okrxCommentModal" :okrx="okrx"/>
  </div>
</template>
<script setup lang="ts">
// common components
import OkrxCommentModal from '@/components/atomic-design/molecules/Okrx/OkrxCommentModal/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import { ref, type PropType } from 'vue';

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const okrxCommentModal = ref<InstanceType <typeof OkrxCommentModal>>()

// functions
function showComments() {
  if (okrxCommentModal.value) {
    okrxCommentModal.value.show()
  }
}
</script>