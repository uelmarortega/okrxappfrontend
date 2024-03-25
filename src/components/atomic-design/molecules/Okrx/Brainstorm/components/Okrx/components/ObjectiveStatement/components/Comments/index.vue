<template>
  <div>
    <button @click="showComments" class="text-gray-600 hover:text-gray-800">
      <Fa :icon="['fal', 'comment']" />
    </button>

    <OkrxCommentModal ref="okrxCommentModal" :okrx="okrx"/>
  </div>
</template>
<script setup lang="ts">
//npm
import { useRoute } from 'vue-router'
// common components
import OkrxCommentModal from '@/components/atomic-design/molecules/Okrx/OkrxCommentModal/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import { ref, type PropType, computed } from 'vue';


defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const route = useRoute()

const okrxCommentModal = ref<InstanceType <typeof OkrxCommentModal>>()

const currentRoute: any = computed(() => {
  return route.name
})

const emits = defineEmits(['showComments'])

// functions
function showComments() {
  if (okrxCommentModal.value && currentRoute.value !== 'huddle.main.okrxs') {
    okrxCommentModal.value.show()
  }else{
    emits('showComments')
  }
}
</script>