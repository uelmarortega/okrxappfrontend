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
import { useRouter } from 'vue-router';
// common components
import OkrxCommentModal from '@/components/atomic-design/molecules/Okrx/OkrxCommentModal/index.vue'
import type { Okrx } from '@/types/Okrx/Okrx';
import { ref, type PropType, computed } from 'vue';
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

const okrxCommentModal = ref<InstanceType <typeof OkrxCommentModal>>()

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
  }else{
    router.push({query: { sub: 'comment' } })
    emits('showComments')
  }
}
</script>